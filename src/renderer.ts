import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {anatomy,colors,type SceneOptions,type RegionId,type CameraAction} from './model'

export async function mountBrain(host:HTMLElement, read:()=>SceneOptions, pick:(id:RegionId)=>void, signal:AbortSignal, hover:(id:RegionId|null,x:number,y:number)=>void){
  const data=await anatomy()
  if(signal.aborted) return
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.65))
  renderer.setClearColor(0,0)
  host.appendChild(renderer.domElement)
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(31,1,.05,30)
  const controls=new OrbitControls(camera,renderer.domElement)
  controls.minDistance=.6; controls.maxDistance=8; controls.enableDamping=false
  controls.rotateSpeed=.7; controls.panSpeed=.65
  let dirty=true
  controls.addEventListener('change',()=>{dirty=true})
  const group=new T.Group()
  scene.add(group)
  const pickable:T.Mesh[]=[]
  const coords=new T.Vector3()
  let seed=943018
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  type Shade={id:RegionId,shell:T.MeshBasicMaterial,lines:T.LineBasicMaterial,points:T.PointsMaterial,particles:T.Points,phases:Float32Array}
  const shades:Shade[]=[]
  const byRegion=Object.keys(colors) as RegionId[]
  
  const asGeometry=(values:number[])=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(values,3));return g}
  const sprite=document.createElement('canvas');sprite.width=sprite.height=32
  const ctx=sprite.getContext('2d')!;const grad=ctx.createRadialGradient(16,16,0,16,16,16)
  grad.addColorStop(0,'#fff');grad.addColorStop(.32,'rgba(255,255,255,.9)');grad.addColorStop(1,'rgba(255,255,255,0)')
  ctx.fillStyle=grad;ctx.fillRect(0,0,32,32);const tex=new T.CanvasTexture(sprite)
  for(const id of byRegion){
    const shell=new T.MeshBasicMaterial({color:colors[id],transparent:true,opacity:.06,side:T.DoubleSide,depthWrite:false})
    const lines=new T.LineBasicMaterial({color:colors[id],transparent:true,blending:T.AdditiveBlending,depthWrite:false})
    const points=new T.PointsMaterial({color:colors[id],size:.006,map:tex,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
    const cloud:number[]=[], contours:number[]=[], pinpoints:number[]=[]
    const box=new T.Box3()
    for(const mesh of data.meshes.filter(m=>m.region===id)){
      const p=mesh.positions,idx=mesh.indices,geo=asGeometry(p);geo.setIndex(idx)
      geo.computeBoundingBox();box.union(geo.boundingBox!)
      const surface=new T.Mesh(geo,shell);surface.userData.id=id;group.add(surface);pickable.push(surface)
      // Intersect the actual surface triangles with oblique planes for fine anatomical contours.
      for(let i=0;i<idx.length;i+=3){
        const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3
        const ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2]
        const vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2]
        const area=.5*Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)
        const count=Math.floor(area*(id==='other'?1900:5400)+rand())
        for(let j=0;j<count;j++){
          const u=Math.sqrt(rand()),v=rand()
          const x=p[a]+u*((1-v)*ux+v*vx),y=p[a+1]+u*((1-v)*uy+v*vy),z=p[a+2]+u*((1-v)*uz+v*vz)
          cloud.push(x,y,z);if(rand()<.015) pinpoints.push(x,y,z)
        }
        const k=(v:number)=>p[v+1]*.89+p[v]*.24+p[v+2]*.33
        const va=k(a),vb=k(b),vc=k(c),step=.014
        for(let cut=Math.ceil(Math.min(va,vb,vc)/step)*step;cut<Math.max(va,vb,vc);cut+=step){
          const seg:number[]=[]
          const cross=(i1:number,i2:number,h1:number,h2:number)=>{
            if((h1<=cut)===(h2<=cut))return
            const t=(cut-h1)/(h2-h1)
            for(let dim=0;dim<3;dim++)seg.push(p[i1+dim]+t*(p[i2+dim]-p[i1+dim]))
          }
          cross(a,b,va,vb);cross(b,c,vb,vc);cross(c,a,vc,va)
          if(seg.length===6)contours.push(...seg)
        }
      }
    }

    group.add(new T.LineSegments(asGeometry(contours),lines),new T.Points(asGeometry(cloud),points))
    const lum=new T.PointsMaterial({color:'#e1ffaf',size:.021,map:tex,blending:T.AdditiveBlending,transparent:true,depthWrite:false,vertexColors:true})
    const pg=asGeometry(pinpoints),phases=new Float32Array(pinpoints.length/3)
    for(let j=0;j<phases.length;j++) phases[j]=pinpoints[j*3]*2+pinpoints[j*3+1]*1.5+rand()*.19
    pg.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(pinpoints.length),3))
    const particles=new T.Points(pg,lum);group.add(particles)
    shades.push({id,shell,lines,points,particles,phases})
  }
  const neural=new T.LineBasicMaterial({color:0xfff0d8,transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false})
  const branches=new T.LineSegments(asGeometry(data.neurons.flatMap(n=>n.segments)),neural);group.add(branches)
  const contacts=new T.Points(asGeometry(data.synapses.flatMap(s=>s.position)),new T.PointsMaterial({color:'#fff3ba',map:tex,size:.013,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
  group.add(contacts)
  let distance=3.1
  const reset=()=>{camera.position.set(.085,.075,distance);controls.target.set(0,0,0);camera.lookAt(controls.target);controls.update();dirty=true}
  const resize=new ResizeObserver(()=>{const {width,height}=host.getBoundingClientRect();camera.aspect=width/Math.max(1,height);camera.updateProjectionMatrix();renderer.setSize(width,height);const next=Math.max(2.65,2.12/(2*Math.tan(31*Math.PI/360)*camera.aspect));if(Math.abs(camera.position.length()-distance)<.12||camera.position.length()<.1){distance=next;reset()}else distance=next;dirty=true})
  resize.observe(host);reset()
  const ray=new T.Raycaster();let startX=0,startY=0
  const down=(e:PointerEvent)=>{startX=e.clientX;startY=e.clientY}
  const hitRegion=(e:PointerEvent):RegionId|null=>{
    const r=host.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),camera)
    return ray.intersectObjects(pickable.filter(m=>m.visible&&m.userData.id!=='other'),false)[0]?.object.userData.id??null
  }
  const up=(e:PointerEvent)=>{if(e.button!==0||Math.hypot(e.clientX-startX,e.clientY-startY)>5)return
    const id=hitRegion(e);if(id)pick(id)
  }
  const leave=()=>hover(null,0,0)
  const move=(e:PointerEvent)=>{if(e.buttons||e.pointerType==='touch'){leave();return}
    const rect=host.getBoundingClientRect()
    hover(hitRegion(e),Math.max(5,Math.min(rect.width-150,e.clientX-rect.left+14)),e.clientY-rect.top+10)
  }
  const el=renderer.domElement;el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);el.addEventListener('pointerdown',down);el.addEventListener('pointerup',up)
  let frame=0,previous=performance.now(),t=0,lastOptions:SceneOptions|undefined
  const tick=(now:number)=>{
    frame=requestAnimationFrame(tick)
    const opts=read(),dt=Math.min((now-previous)/1000,.1);previous=now
    const moved=opts.playing&&opts.activity&&!opts.reduced&&!document.hidden
    if(!dirty && opts===lastOptions&&!moved)return
    const change=opts!==lastOptions
    if(moved)t+=dt*opts.speed
    for(const s of shades){
      const visible=!opts.hidden.includes(s.id),focus=opts.selected===s.id,dim=opts.selected&&!focus?.26:1
      const target=dim*opts.opacity*(s.id==='other'?.48:1)*(focus?1.22:1)
      const blend=opts.reduced?1:Math.min(1,dt*15)
      s.lines.opacity=T.MathUtils.lerp(s.lines.opacity,visible?target*.38:0,blend)
      s.points.opacity=T.MathUtils.lerp(s.points.opacity,visible?target*.95:0,blend)
      s.shell.opacity=visible?target*.08:0
      if(change){for(const mat of [s.lines,s.shell,s.points])mat.color.set(opts.palette[s.id])
        for(const m of pickable.filter(m=>m.userData.id===s.id))m.visible=visible}
      s.particles.visible=opts.activity&&visible&&(!opts.selected||focus)
      if(s.particles.visible){const attr=s.particles.geometry.getAttribute('color');for(let j=0;j<s.phases.length;j++){const v=Math.pow(.5+.5*Math.cos(s.phases[j]*6-t*3.4),5)*opts.intensity;attr.setXYZ(j,v,v,v)}attr.needsUpdate=true}
    }
    branches.visible=contacts.visible=opts.neurons
    neural.opacity=opts.opacity*(opts.selected?.25:.6)
    renderer.render(scene,camera);lastOptions=opts
    dirty=shades.some(s=>Math.abs(s.points.opacity-(opts.hidden.includes(s.id)?0:opts.opacity*(opts.selected&&opts.selected!==s.id?.26:1)*(s.id==='other'?.48:1)*(opts.selected===s.id?1.22:1)*.95))>.003)
  }
  tick(previous)
  const action=(a:CameraAction|'restart')=>{
    if(a==='restart'){t=0;dirty=true;return}
    if(a==='reset'){reset();return}
    const offset=camera.position.clone().sub(controls.target)
    if(a==='in'||a==='out')offset.setLength(T.MathUtils.clamp(offset.length()*(a==='in'?.85:1.18),controls.minDistance,controls.maxDistance))
    else if(a.startsWith('pan')){
      coords.set(a==='panRight'?.09:a==='panLeft'?-.09:0,a==='panUp'?.09:a==='panDown'?-.09:0,0).applyQuaternion(camera.quaternion)
      controls.target.add(coords)
    }else{
      const sph=new T.Spherical().setFromVector3(offset)
      sph.theta+=a==='left'?-.16:a==='right'?.16:0;sph.phi+=a==='up'?-.12:a==='down'?.12:0;sph.makeSafe();offset.setFromSpherical(sph)
    }
    camera.position.copy(controls.target).add(offset);controls.update();dirty=true
  }
  signal.addEventListener('abort',()=>{cancelAnimationFrame(frame);resize.disconnect();controls.dispose();el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);el.removeEventListener('pointerdown',down);el.removeEventListener('pointerup',up)
    const materials=new Set<T.Material>();group.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.LineSegments||o instanceof T.Points){o.geometry.dispose();materials.add(o.material)}})
    materials.forEach(m=>m.dispose());tex.dispose();renderer.dispose();el.remove()
  },{once:true})
  return action
}
