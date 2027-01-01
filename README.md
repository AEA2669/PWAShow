# PWA Lab

PWA Lab is a no-build, browser-based workshop for exploring Progressive Web App capabilities and modern web platform APIs. It combines interactive demonstrations, browser feature detection, permission-driven experiments, a searchable capability catalog, and a live activity console in a single static page.

The project is intended for developers, students, QA engineers, and anyone who wants to see what the browser running the page can do. It is also useful as a compact demonstration site for PWA concepts such as installation, offline caching, notifications, local persistence, device capabilities, and browser-native user interfaces.

> **Important:** Web APIs are not uniformly implemented. Support can vary by browser engine, browser version, operating system, device hardware, secure-context status, user permissions, enterprise policy, and whether the app is installed. PWA Lab reports the current environment; it does not imply that every listed capability is available everywhere.

## Contents

- [Project goals](#project-goals)
- [What is included](#what-is-included)
- [Run locally](#run-locally)
- [Deploy to GitHub Pages](#deploy-to-github-pages)
- [Using the showcase](#using-the-showcase)
- [Browser and permission requirements](#browser-and-permission-requirements)
- [Offline behavior](#offline-behavior)
- [Service worker behavior](#service-worker-behavior)
- [Privacy and safety](#privacy-and-safety)
- [Project files](#project-files)
- [Testing and troubleshooting](#testing-and-troubleshooting)
- [Adding or changing a feature](#adding-or-changing-a-feature)
- [Feature reference](#feature-reference)
- [Known limitations](#known-limitations)

## Project goals

PWA Lab is designed to make browser capabilities tangible:

1. **Try the API, not just read about it.** Interactive labs expose controls and show results when a capability can be exercised safely.
2. **See what this browser supports.** Capability labels are based on feature detection, with permission and hardware limitations called out where applicable.
3. **Compare platform behavior.** The same page can be opened in desktop and mobile browsers, installed and uninstalled, online and offline, and under different permission states.
4. **Keep the project easy to host.** The app is plain HTML, CSS, and JavaScript. There is no package installation, compilation step, framework runtime, or server-side component.
5. **Make browser APIs approachable.** The catalog includes descriptions, a “Try it out” panel, editable examples, and a live result area.

## What is included

### Main interactive labs

The feature workspace includes demonstrations for:

- Native notifications and permission requests
- App icon badging
- Native Web Share
- Vibration patterns
- Screen Wake Lock
- Geolocation and a map link
- Clipboard read and write
- Battery, network, CPU, and device-memory telemetry where exposed
- Fullscreen and theme-color changes
- A browser-persisted offline action queue
- Cache Storage inspection and clearing
- Service worker registration state, update, and unregister controls
- Push subscription creation and endpoint inspection
- Editable notification payloads
- Background Sync and Periodic Background Sync registration attempts
- File System Access open and save flows where implemented
- Camera and microphone stream preview
- Installability and standalone-display status
- IndexedDB record creation, reading, and clearing
- Network state and latency probing
- Speech recognition when the browser exposes the API
- A browser technology playground with editable, sandboxed HTML/CSS/JavaScript examples

APIs that require a user gesture, permission, connected hardware, or an installed app may ask for authorization or report that the current environment cannot complete the action. This is expected behavior, not a guarantee that the API is broken.

### Capability catalogs

The UI provides two separate catalogs:

- **PWA capabilities:** a curated list focused on installation, manifests, offline storage, service workers, notifications, background work, and device integration.
- **Web APIs:** a broader browser-platform catalog covering DOM, CSS, JavaScript, storage, networking, workers, security, graphics, media, sensors, hardware, performance, and related APIs.

Catalog entries display a support estimate and open a “Try it out” panel. The panel supplies controls when the API has a safe interactive example, an output area, and a code example that can be copied. Some entries are support checks or explanatory experiments rather than full integrations; a detected interface does not mean every permission or hardware action is available.

The [1,000-feature browser reference](./browser-features.md) is a curated inventory of API families and capabilities. It is a learning and planning reference, not a complete conformance database or a promise that every item has a dedicated demo.

### Web technology and DOM playground

The **Web technology · 501 tryouts** category is a hands-on playground rather than an API support matrix. Choose an example, inspect or edit its complete HTML, and interact with the live sandboxed preview. Eighteen focused sections each contain 25 demos: DOM and document; Navigation, URL, and page lifecycle; Storage and local persistence; Networking and transport; Workers and concurrency; Security, identity, and cryptography; Audio and sound; Video, camera, and capture; Graphics, imaging, and rendering; Sensors and device state; PWA, install, and offline; Notifications and background work; Files, clipboard, and sharing; Speech, text, and internationalization; Hardware and device connectivity; Data formats and computation; Performance, diagnostics, and browser introspection; and Browser UI, payment, and specialized APIs. A separate Core examples filter keeps the original 51 technology demonstrations easy to find.

The demos include real localStorage/sessionStorage, IndexedDB, Cache Storage, OPFS, Web Crypto, Web Audio, WebRTC local peers, worker messaging, same-origin transport, generated camera-free media capture, MediaRecorder-to-SourceBuffer playback, WebGL drawing, WebGPU compute and rendering, sensor reads, cache strategies, offline form queuing, notification/service-worker interactions, local file reading and object URLs, native file pickers, clipboard text/rich/image writes, native sharing, speech recognition/synthesis, locale-sensitive formatting and text segmentation, binary buffers and compression streams, WebAssembly compilation/instantiation and proposal probes, performance observers and User Timing, native payment and dialog surfaces, launch and display APIs, and permission-gated hardware device pickers and transfers. Unsupported APIs and operations requiring hardware, user permission, a visible foreground page, or browser policy report their limitation instead of claiming success. Storage and several permission- or origin-sensitive APIs use a narrow message bridge that accepts only predefined actions from the active preview frame; editable code remains in an opaque-origin sandbox and is never given unrestricted access to the host page. Examples that require external echo servers, ICE services, user-selected files, passkeys, hardware, browser permissions, or special response headers explain those requirements and wait for an explicit user action.

Use **Run in sandbox** after editing example code to reload it. Popup and unload behavior is subject to browser policy, and lifecycle events such as freeze, unload, and BFCache restoration are not guaranteed to fire. Storage estimates are approximate; storage partition keys are not fully exposed to page scripts; browser-managed events may not occur during a test; and service-worker/background-task registration does not guarantee execution. Some features require a secure origin or server configuration, including COOP/COEP/CORP/CSP headers. Device-facing APIs may be blocked in sandboxed frames or still require browser permission.

### WebAssembly playground

The WebAssembly catalog entry includes a self-contained WebAssembly binary. The demo validates, compiles, and instantiates the module, then calls an exported integer-add function. It also demonstrates JavaScript access to WebAssembly linear memory and provides a small repeated-call timing exercise.

### Try-it-out panel

Selecting an item in a capability catalog opens an overlay with:

- A short feature description and current support result
- API-specific inputs for selected features
- A live result or error message
- A representative code example
- A control to copy the code example

The panel closes with the close button, Escape, or a click on the backdrop. Permission prompts and device pickers remain under the browser's control.

### Activity console

The activity console records important actions and outcomes during the current page session, including successful demonstrations, warnings, and failures. It is a diagnostic aid rather than a persistent audit log.

## Run locally

No dependencies or build tools are required. From the project directory, start a static server:

```sh
python3 -m http.server 4173
```

Then open:

```text
http://localhost:4173/
```

Using `localhost` matters. Browsers treat localhost as a secure context for many APIs, including service workers and media capture. Opening the HTML directly using a `file://` URL will disable or restrict important features.

Any static HTTP server can be used instead. For example, use the editor's Live Server extension or another local development server. Stop the server with `Ctrl+C` in its terminal when finished.

## Deploy to GitHub Pages

The repository can be published as a GitHub Pages static site:

1. Keep `index.html`, `manifest.webmanifest`, `sw.js`, and `icon.svg` available in the published directory.
2. In the repository's **Settings → Pages**, select the intended branch and folder (commonly the repository root).
3. Wait for GitHub Pages to publish, then open the HTTPS URL.
4. Test installation and offline behavior from the published HTTPS site.

The manifest uses relative paths and a relative start URL so it can work from a project site under a repository subpath. If you move the app into a nested folder, update the manifest scope/start URL and the service-worker asset paths to match.

GitHub Pages is static hosting. Push delivery to a real subscription requires a push service, server-side sender, and VAPID configuration. The front-end can demonstrate subscription creation where supported, but the static site alone cannot send a push message to that subscription.

## Using the showcase

1. Open the page over HTTPS or localhost.
2. Use the search field to find a capability or browse by category.
3. Review the support label before launching a demo.
4. Select **Try it out** to open the interactive panel.
5. Provide any requested input and run the experiment.
6. Read the output and activity log. Permission denials and unsupported results are useful compatibility findings.
7. Try the same URL in another browser or device for comparison.

For a reliable comparison, test the same browser version and device with a clean permission state. Some APIs are gesture-gated, secure-context-only, restricted to installed applications, or unavailable in private browsing.

## Browser and permission requirements

### Secure contexts

Many modern APIs are only exposed on HTTPS or a browser-recognized secure origin such as `localhost`. These commonly include service workers, camera/microphone capture, clipboard access, geolocation, file pickers, and several hardware APIs.

### User gestures

Browsers often require a direct click or tap before showing a permission prompt, opening a picker, starting audio, entering fullscreen, sharing content, or controlling a device. Trigger these features using their visible buttons rather than calling them automatically during page load.

### Permissions and privacy

Camera, microphone, geolocation, notifications, clipboard, Bluetooth, USB, serial, HID, NFC, and related APIs may require explicit permission. A permission can be denied, revoked, limited by browser policy, or granted only for the current session. Some browsers do not expose a prompt for an API even when its JavaScript interface exists.

### Chrome and Firefox differences

Chrome/Chromium and Firefox share many core Web APIs but do not provide identical feature sets. Vendor-specific APIs, experimental APIs, device integrations, background capabilities, and speech recognition are particularly likely to differ. The showcase should be treated as a live feature check for the current browser—not as a browser-engine certification.

Firefox may omit APIs that are available in Chromium, and Chromium-based browsers may expose an API that is unsupported on the current operating system or device. The support badge should be read as an initial capability signal; the actual tryout result is the stronger evidence.

## Offline behavior

The service worker precaches the app shell files listed in `sw.js`. After the service worker has installed successfully and the required resources are cached, the page can load from the cache while offline.

The offline action queue is a local demonstration backed by browser storage. It is not a production server submission queue: it does not transmit queued actions to an application backend. It is intended to show persistence and an offline-oriented interaction pattern.

To test the offline shell:

1. Visit the site once while online.
2. Wait for the service worker to install and activate.
3. Reload the page once so it is controlled by the worker.
4. Use browser developer tools to switch the network to **Offline**.
5. Reload and verify the cached shell still opens.
6. Restore the network when finished.

Third-party assets such as externally hosted fonts may not be available offline unless they have already been cached by the browser. The essential app shell does not depend on those fonts to render.

## Service worker behavior

`sw.js` uses a versioned cache named `pwa-lab-v2`. During installation it caches the root page, `index.html`, the manifest, and the SVG icon. During activation it removes older cache names and claims open clients. For fetches, it returns a cache match when one exists and otherwise requests the resource from the network.

The worker also includes handlers for notification clicks, push events, Background Sync, and Periodic Background Sync. Actual support and delivery depend on the browser. Background Sync APIs are not implemented in every browser, and periodic background work is subject to browser scheduling and install/engagement policies.

Worker-backed interactive demos wait briefly for activation and report a clear error if the worker does not become active; inspection-only demos can still report registration and API support without waiting for activation.

The push handler can display a notification when a push event reaches the worker. Sending that event requires a real push service and a server-side sender. A browser-generated subscription by itself does not produce push messages.

When making changes to the precached file set, update the cache version and `ASSETS` list in `sw.js`. Test upgrades in a browser with an existing service-worker registration so the new install and activation behavior is exercised.

## Privacy and safety

- The app requests sensitive permissions only after a user action.
- Camera and microphone streams are stopped when the relevant preview or tryout is closed, where the UI owns that stream.
- Location data is shown locally and used to construct a map link only after the user requests a location.
- Clipboard read/write tests operate on the user's clipboard and require an explicit action.
- Hardware pickers allow the user to choose whether to expose a device.
- The Web API tryout surface runs editable examples in a sandboxed preview frame. Do not paste untrusted or sensitive code into any code runner.
- No backend, analytics service, account, or remote API is required by the core project.

The experience is a developer showcase, not a security boundary or a production-ready implementation of every API. Review permission behavior, data retention, error handling, and threat models before reusing an example in a real product.

## Project files

```text
.
├── index.html              # App layout, styling, feature catalogs, and client-side logic
├── manifest.webmanifest    # Install metadata and app display configuration
├── sw.js                   # Offline cache and background event handlers
├── icon.svg                # App icon used by the manifest and notifications
├── browser-features.md     # Curated 500-item browser feature/API reference
└── README.md               # Project documentation
```

The app is intentionally self-contained in `index.html` to keep static hosting straightforward. The Google Fonts stylesheet is an optional visual enhancement; the page has local font fallbacks if it cannot load.

## Testing and troubleshooting

### The install button does not appear

Install prompts are browser-controlled. Confirm the site is served over HTTPS (or localhost), the manifest loads, the icon is reachable, and the app meets the current browser's installability checks. Some browsers install through their own menu and do not fire `beforeinstallprompt`.

### The service worker is missing or offline mode fails

Confirm the page is on localhost or HTTPS, `sw.js` is served from the same origin and within the app's scope, and the worker has completed installation. Inspect the browser's Application/Storage developer-tools panel for registration and cache errors.

### A feature says it is supported but the action fails

An API property can exist while the action is blocked by permission, user activation, browser policy, missing hardware, an insecure context, or a platform-specific limitation. Read the result and activity log, check the browser's permission settings, and retry with the correct device or origin.

### Speech recognition does not work

Speech recognition is not uniformly available and may rely on browser-specific services. Check the speech feature's support indicator, allow microphone use if requested, use a supported browser, and ensure the device has a working microphone. Speech synthesis is a separate API and can work even when recognition is unavailable.

### File pickers or device APIs do not open

These APIs generally require HTTPS/localhost and a direct user action. Some are restricted to Chromium-based browsers or supported operating systems. Canceling the picker is a normal user outcome and should not be treated as a successful device connection.

### The page looks stale after an update

The service worker may still serve a cached copy. Reload after the worker activates, use the service-worker controls in the app, or clear this origin's site data from browser developer tools. Increment the cache name when changing the offline shell.

## Adding or changing a feature

The app's presentation, feature definitions, and browser interactions are in `index.html`.

When adding a feature:

1. Add a clear description and searchable terms.
2. Use feature detection rather than browser-name detection wherever possible.
3. Distinguish API presence from permission granted, hardware available, and operation completed.
4. Require a user gesture for browser APIs that need one.
5. Handle user cancellation separately from an actual failure.
6. Show a useful output or error and add an activity-log entry.
7. Avoid silently treating unsupported behavior as success.
8. Keep sensitive values and device data local unless the user explicitly requests otherwise.
9. Add assets to the service-worker precache list when they are essential offline resources.
10. Verify the feature on more than one browser engine when practical.

For APIs that cannot be exercised without a backend (for example, Web Push delivery), describe the missing infrastructure and provide a safe capability or subscription demo rather than claiming end-to-end delivery.

## Feature reference

See [browser-features.md](./browser-features.md) for a categorized list of 1,000 browser feature and Web API capabilities. The reference spans DOM, navigation, storage, networking, workers, security, media, graphics, sensors, PWA behavior, CSS, accessibility, hardware access, computation, performance, and specialized APIs. Its implementation ledger identifies which capabilities already have app demos and which are reference-only.

## Known limitations

- Browser APIs evolve quickly; support labels and notes can become outdated as browsers change.
- The feature inventory is broad but cannot include every API, specification detail, vendor extension, permission variation, or browser-specific behavior.
- Some catalog rows are interface-level support checks and do not yet have a fully featured, dedicated end-to-end lab.
- Background and push capabilities require browser support and, for real delivery, server-side infrastructure.
- Some features are restricted to installed apps, secure contexts, a particular device class, a user gesture, or browser-specific implementations.
- Network latency is an approximate request timing from the current page, not a controlled speed test.
- Compatibility scores are an at-a-glance summary, not a standards-conformance grade.
- The app is a showcase and learning tool; it is not a production PWA starter template or a substitute for cross-browser QA.

## License

No license file is currently included. Add a license before redistributing the project if you intend to grant reuse rights.
