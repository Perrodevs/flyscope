# Beta validation · 2026-12-04

Checks used a local Vite production build mounted at the GitHub Pages base path. Screenshot dimensions are 1440 × 960 on desktop and 390 × 844 for the mobile layout.

| Environment | Observed result |
| --- | --- |
| Google Chrome 158, macOS | Rendered WebGL2. Exercised all six sections, mouse selection, camera rotation, zoom, pan, reset, fullscreen, layer visibility, region color, opacity, inspector collapse and EN/ES persistence. Recorded distinct frames while playing, identical frames while paused, and a changed frame after restart. |
| Safari 27.0, macOS | Loaded the production build in the Safari app, rendered WebGL2, opened a region deep link, selected a real neuron pair, paused activity, inspected a credited gallery plate and switched the atlas to Spanish. |
| Firefox 161, macOS | Repeated the native-browser checks above on the production build, including WebGL2 and the sampled neuron pair. |
| Playwright WebKit 27.2 | Repeated navigation, picking, camera, activity, gallery and language checks. |
| Chrome mobile emulation | 390 × 844 layout fit the viewport. Tested mobile navigation, synthetic two-finger pinch and one-finger orbit. The camera changed in both cases. Reduced motion produced a stable activity frame. |
| WebGL2 unavailable | Verified the whole-brain image fallback and its replacement with a regional plate when an anatomical region was selected. |
| Accessibility | Axe WCAG 2 A/AA and 2.1 AA reported zero violations in eight tested states, including the open gallery dialog, Spanish sources and mobile overview. Also exercised keyboard camera controls, Escape and dialog focus return. |
| Sources | Checked 39 distinct source and license URLs across the application and scientific notes. All returned HTTP 200. One unavailable historical Flickr link was replaced by its surviving Wikimedia record. |
| Build and regression suite | TypeScript and Vite production build passed. Three Playwright regression tests passed. Chrome and WebKit recorded no page errors, console errors or HTTP errors during the functional run. |

## Local performance

- Five fresh Chrome contexts at 1440 × 960 on the same local server. From navigation time origin to the first ready viewer control after renderer initialization: **153, 146, 120, 117 and 117 ms**. Median **120 ms**. Browser and OS caches outside these contexts may be warm.
- In one 2.2-second Chrome activity sample, the browser delivered 133 animation callbacks, approximately **60 callbacks/s**. This measures animation scheduling under the test conditions, not GPU frame delivery.
- Production files totaled **3.00 MB** before transfer compression. The scientific anatomy file is 1,011,702 bytes or 269,095 bytes with gzip level 6. All production JavaScript together is about 212 kB with gzip level 6. Compression figures were computed on files, independent of hosting headers.

Cell sampling and simplification are described in [Anatomy](ANATOMY.md). The tests used desktop browsers and mobile emulation. Physical phones, screen-reader usability, hosted network latency and public GitHub Pages availability remain unverified for this private review build.
