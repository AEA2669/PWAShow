# 1,000 Browser Features and Web API Capabilities

A broad, cross-browser showcase inventory for modern Chromium, Firefox, and other browsers. Availability varies by browser, operating system, permission, secure context, user activation, hardware, and policy. Some entries are standards families or related capabilities rather than a single JavaScript property.

## What is already in the project

This ledger distinguishes **implemented demos** from APIs that are only detected or documented. A feature appearing in the inventory does not mean the page has a complete hands-on demo for it.

| Project area | Current implementation |
| --- | --- |
| Core showcase | Single-page app with feature search, categories, responsive layout, compatibility summary, and activity log |
| PWA interactive labs | Notification permission/send, app badge, Web Share, vibration, Wake Lock, geolocation, clipboard, device telemetry, fullscreen/theme color |
| Offline and background labs | Local offline action queue, Cache Storage inspection/purge, service-worker status/update/unregister, notification payload, Background Sync and Periodic Sync registration attempts |
| Device and media labs | File open/save where available, camera/microphone preview, installability status, network latency probe, speech recognition |
| Data lab | IndexedDB open/add/read/clear operations |
| PWA catalog | Curated 50-item PWA capability/support catalog with a try-it panel |
| Web API catalog | Browser capability catalog with per-entry support checks and API examples; some entries are demonstrations, others are presence checks or explanatory fallbacks |
| Web technology playground | 501 editable examples across eighteen 25-demo sections (DOM, navigation, storage, networking, workers, security, audio, video, graphics, sensors, PWA/offline, notifications/background work, files/clipboard/sharing, speech/text/internationalization, hardware/device connectivity, data/computation, performance/diagnostics, browser UI/specialized APIs) plus a separate 51-demo Core filter; constrained storage and privileged API actions use a source-validated host-page message bridge |
| WebAssembly | Self-contained compiled WebAssembly add function, validation, linear-memory example, and call benchmark |
| Reference inventory | The numbered entries below are a planning and learning index. Reference-only items are **not** automatically implemented as controls or demos. |

### Clearly implemented tryouts

Examples with real interactive behavior include notification requests and sending, app badge changes, native sharing, vibration patterns, Wake Lock acquisition/release, geolocation and available sensor reads, clipboard text/rich/image operations, IndexedDB CRUD/schema changes/cursors, Cache Storage strategies and OPFS, local/session storage, Fetch streams and cancellation, XHR, local WebRTC data channels, dedicated/module/shared workers, transferable data, Web Crypto digests/encryption/signatures, permission queries, Trusted Types/Sanitizer where available, Web Audio nodes/buffers/worklets, speech synthesis/recognition, locale-aware date/number/list formatting and text segmentation, file input and FileReader experiments, native file save/open/directory pickers, object URL lifecycle, Contact Picker, and WebAssembly execution. Media tryouts generate local canvas video, record it, and feed timed chunks to a MediaSource SourceBuffer; graphics tryouts render with Canvas 2D, WebGL, and WebGPU when supported; PWA/offline and background demos exercise cache strategies, queued form retries, badges, and service-worker messaging. Dedicated hardware tryouts cover Bluetooth GATT, USB, Serial, HID, NFC/NDEF, MIDI permissions, local fonts, EyeDropper, and barcode detection through explicit user-selected actions. Hardware, passkeys, external transport endpoints, policy-controlled APIs, and server-header behavior remain subject to browser support, user permission, foreground visibility, and origin setup; the demos report these limits rather than simulating a successful browser result.

Some of these need HTTPS or localhost, a user gesture, browser permission, supported hardware, or an API implementation in the current browser. Other catalog entries report interface availability and provide a representative code sample; they should not be interpreted as full feature implementations.

> **Scope note:** This is a curated list of 1,000 feature/API capabilities and technology facets—not a claim that every browser standard, browser-specific extension, vendor flag, API member, or future proposal is covered. Browser specifications continue to change.

## 1. DOM and document fundamentals
001. Document Object Model (DOM)  
002. DOM tree traversal  
003. Element querying with `querySelector`  
004. Live and static node collections  
005. Element attributes and `dataset`  
006. Class list manipulation  
007. Inline style access  
008. Computed style inspection  
009. DOM insertion and removal  
010. DOM cloning and adoption  
011. `DocumentFragment` batching  
012. HTML template elements  
013. Custom elements registry  
014. Custom element lifecycle callbacks  
015. Shadow DOM open roots  
016. Shadow DOM closed roots  
017. Declarative Shadow DOM  
018. Slots and slot assignment  
019. Mutation Observer  
020. Intersection Observer  
021. Resize Observer  
022. Range API  
023. Selection API  
024. TreeWalker and NodeIterator  
025. DOMParser and XMLSerializer

## 2. Navigation, URL, and page lifecycle
026. URL and URLSearchParams  
027. URLPattern matching  
028. History `pushState`  
029. History `replaceState`  
030. `popstate` navigation events  
031. Navigation API  
032. Navigation interception  
033. Same-document navigation  
034. Hash navigation  
035. Referrer and referrer policy  
036. Page Visibility API  
037. `pageshow` and `pagehide`  
038. Back-forward cache restoration  
039. Freeze and resume lifecycle events  
040. `beforeunload` handling  
041. `unload` lifecycle support  
042. `DOMContentLoaded` event  
043. Load and error events  
044. `document.readyState`  
045. `document.activeElement`  
046. Focus and blur navigation  
047. `window.open` and popup policy  
048. `window.close` policy  
049. `window.name` browsing context state  
050. `postMessage` between windows

## 3. Storage and local persistence
051. `localStorage`  
052. `sessionStorage`  
053. Storage events across tabs  
054. IndexedDB databases  
055. IndexedDB object stores  
056. IndexedDB indexes  
057. IndexedDB transactions  
058. IndexedDB cursors  
059. IndexedDB version upgrades  
060. Cache Storage API  
061. Named caches  
062. Cache match and lookup  
063. Cache put and update  
064. Cache deletion  
065. Storage Manager estimates  
066. Storage quota reporting  
067. Persistent storage request  
068. Storage persistence status  
069. Origin Private File System (OPFS)  
070. OPFS synchronous access handles  
071. File System Access API handles  
072. File and directory handles  
073. Storage partitioning  
074. Storage Buckets API  
075. Cookie Store API

## 4. Networking and transport
076. Fetch API  
077. Fetch streaming response bodies  
078. Request and Response objects  
079. Headers API  
080. AbortController request cancellation  
081. AbortSignal timeout  
082. Keepalive fetch requests  
083. `navigator.sendBeacon`  
084. XMLHttpRequest  
085. WebSocket connections  
086. WebSocket binary messages  
087. Server-Sent Events  
088. WebTransport sessions  
089. WebTransport datagrams  
090. WebTransport bidirectional streams  
091. WebRTC peer connections  
092. RTC data channels  
093. ICE candidate gathering  
094. STUN and TURN negotiation  
095. WebRTC statistics  
096. Cross-Origin Resource Sharing (CORS)  
097. Cross-Origin isolation  
098. Content Security Policy (CSP)  
099. Referrer Policy  
100. Network Information API

## 5. Workers and concurrency
101. Dedicated Web Workers  
102. Module Web Workers  
103. Shared Workers  
104. Service Workers  
105. Worker message events  
106. `postMessage` structured cloning  
107. Transferable ArrayBuffers  
108. Transferable ImageBitmaps  
109. MessageChannel ports  
110. BroadcastChannel messaging  
111. Atomics synchronization  
112. SharedArrayBuffer memory  
113. Web Locks API  
114. Worker termination  
115. Worker error events  
116. OffscreenCanvas in workers  
117. WebAssembly in workers  
118. Worker timers  
119. Worker fetch requests  
120. Worker module imports  
121. Service worker lifecycle  
122. Service worker client control  
123. Background Sync registration  
124. Periodic Background Sync  
125. Background task coordination

## 6. Security, identity, and cryptography
126. Web Crypto random values  
127. SubtleCrypto digest  
128. SubtleCrypto key generation  
129. SubtleCrypto encryption and decryption  
130. SubtleCrypto signatures  
131. SubtleCrypto key import and export  
132. Web Authentication (WebAuthn)  
133. Passkey credential creation  
134. Passkey assertion  
135. Conditional passkey UI  
136. Credential Management API  
137. Federated credential access  
138. Permissions API queries  
139. Permission state changes  
140. Permissions Policy  
141. Trusted Types  
142. Trusted HTML  
143. Trusted Script URLs  
144. Sanitizer API  
145. Reporting API  
146. ReportingObserver  
147. Cross-Origin Opener Policy (COOP)  
148. Cross-Origin Embedder Policy (COEP)  
149. Cross-Origin Resource Policy (CORP)  
150. Secure Context detection

## 7. Audio and sound
151. Web Audio API  
152. AudioContext lifecycle  
153. Audio destination output  
154. OscillatorNode tone generation  
155. GainNode volume control  
156. BiquadFilterNode filtering  
157. AnalyserNode frequency analysis  
158. AudioBuffer playback  
159. AudioBufferSourceNode  
160. AudioWorklet processing  
161. AudioWorkletProcessor  
162. MediaElementAudioSourceNode  
163. MediaStreamAudioSourceNode  
164. Audio input device enumeration  
165. Audio output device selection  
166. `setSinkId` output routing  
167. Web MIDI access  
168. MIDI input messages  
169. MIDI output messages  
170. Speech synthesis  
171. Speech synthesis voices  
172. Speech synthesis utterance events  
173. Speech recognition  
174. Speech recognition interim results  
175. Speech recognition language selection

## 8. Video, camera, and capture
176. `getUserMedia` camera capture  
177. `getUserMedia` microphone capture  
178. MediaStream tracks  
179. MediaStream constraints  
180. Camera device selection  
181. Microphone device selection  
182. MediaDevices device enumeration  
183. `getDisplayMedia` screen capture  
184. Screen capture audio  
185. MediaRecorder video recording  
186. MediaRecorder audio recording  
187. MediaRecorder MIME type support  
188. MediaRecorder data chunks  
189. Media Source Extensions  
190. SourceBuffer streaming playback  
191. Encrypted Media Extensions  
192. MediaCapabilities decoding queries  
193. MediaCapabilities encoding queries  
194. Picture-in-Picture video  
195. Document Picture-in-Picture  
196. Remote Playback API  
197. Presentation API  
198. Media Session metadata  
199. Media Session action handlers  
200. Video frame callbacks

## 9. Graphics, imaging, and rendering
201. Canvas 2D rendering  
202. Canvas gradients and patterns  
203. Canvas pixel image data  
204. Canvas text metrics  
205. Canvas capture streams  
206. OffscreenCanvas rendering  
207. WebGL 1  
208. WebGL 2  
209. WebGL shader compilation  
210. WebGL framebuffer rendering  
211. WebGL texture uploads  
212. WebGL extensions  
213. WebGPU adapter discovery  
214. WebGPU device requests  
215. WebGPU render pipelines  
216. WebGPU compute pipelines  
217. WebGPU buffers and mapping  
218. WebGPU textures  
219. WebGPU shader language (WGSL)  
220. WebXR device discovery  
221. WebXR immersive VR sessions  
222. WebXR immersive AR sessions  
223. WebXR hit testing  
224. ImageBitmap decoding  
225. ImageDecoder API

## 10. Sensors and device state
226. Geolocation current position  
227. Geolocation watch position  
228. Geolocation accuracy reporting  
229. DeviceOrientation events  
230. DeviceMotion events  
231. Generic Sensor API  
232. Accelerometer readings  
233. LinearAccelerationSensor  
234. GravitySensor  
235. Gyroscope readings  
236. AbsoluteOrientationSensor  
237. RelativeOrientationSensor  
238. Magnetometer readings  
239. AmbientLightSensor  
240. Proximity sensor support  
241. Battery Status API  
242. Hardware concurrency  
243. Device memory estimate  
244. Network connection type  
245. Screen orientation state  
246. Screen orientation lock  
247. Vibration API  
248. Gamepad API  
249. Gamepad button and axis state  
250. Gamepad haptic actuators

## 11. PWA, install, and offline
251. Web App Manifest  
252. Manifest `name` and `short_name`  
253. Manifest `start_url`  
254. Manifest `scope`  
255. Manifest display modes  
256. Manifest theme and background colors  
257. Manifest app icons  
258. Maskable icons  
259. Manifest screenshots  
260. Manifest shortcuts  
261. Manifest share target  
262. Manifest file handlers  
263. Manifest protocol handlers  
264. Manifest launch handler  
265. Manifest URL handlers  
266. Install prompt event  
267. Installed app detection  
268. Standalone display detection  
269. App Badging API  
270. Offline shell precaching  
271. Network-first caching  
272. Cache-first caching  
273. Stale-while-revalidate caching  
274. Offline fallback routes  
275. Offline form queueing

## 12. Notifications and background work
276. Notification permission  
277. Basic notifications  
278. Notification body and tag  
279. Notification icon and badge  
280. Notification actions  
281. Notification interaction requirement  
282. Notification vibration  
283. Notification renotify  
284. Notification click handling  
285. Notification close handling  
286. Service worker `showNotification`  
287. Push subscription  
288. Push subscription endpoint  
289. Push message event  
290. Push payload parsing  
291. Push subscription unsubscribe  
292. Background Sync  
293. One-off sync retry  
294. Periodic Background Sync  
295. Background Fetch  
296. Background task completion events  
297. Content Indexing  
298. Badging clear operation  
299. Notification permission inspection  
300. Notification persistence

## 13. CSS and visual platform
301. CSS custom properties  
302. CSS nesting  
303. CSS `:has()` selector  
304. CSS container queries  
305. Container query units  
306. CSS subgrid  
307. CSS masonry layout support  
308. CSS logical properties  
309. CSS aspect ratio  
310. CSS `content-visibility`  
311. CSS containment  
312. CSS cascade layers  
313. CSS scope rules  
314. CSS anchor positioning  
315. CSS view transitions  
316. Scroll-driven animations  
317. Scroll timelines  
318. CSS `@property` registration  
319. CSS color functions  
320. `color-mix()`  
321. `oklch()` color space  
322. Wide-gamut display colors  
323. CSS masking  
324. CSS filters and backdrop filters  
325. CSS `env()` safe-area insets

## 14. Accessibility, input, and forms
326. Constraint Validation API  
327. Custom validity messages  
328. FormData construction  
329. FormData submit events  
330. Form-associated custom elements  
331. Input type support  
332. Date and time input controls  
333. Color input control  
334. File input multiple selection  
335. `inputmode` virtual keyboard hints  
336. VirtualKeyboard API  
337. Keyboard Lock API  
338. Keyboard layout map  
339. Pointer Events  
340. Pointer capture  
341. Pointer pressure and tilt  
342. Touch Events  
343. Drag and Drop API  
344. DataTransfer payloads  
345. Fullscreen API  
346. Pointer Lock API  
347. Clipboard read permission  
348. Clipboard write permission  
349. Reduced motion preference  
350. Forced colors preference

## 15. Files, clipboard, and sharing
351. File API metadata  
352. File text reading  
353. FileReader text  
354. FileReader data URLs  
355. Blob creation  
356. Blob slicing  
357. Object URL creation  
358. Object URL revocation  
359. File System Access open picker  
360. File System Access save picker  
361. Directory picker  
362. FileSystemWritableFileStream  
363. FileSystemSyncAccessHandle  
364. File System Access permission query  
365. Clipboard API text read  
366. Clipboard API text write  
367. ClipboardItem rich data  
368. Clipboard image write  
369. Async Clipboard permission  
370. Web Share API  
371. Web Share URL sharing  
372. Web Share text sharing  
373. Web Share file sharing  
374. Contact Picker API  
375. Drag-and-drop file import

## 16. Speech, text, and internationalization
376. SpeechRecognition API  
377. Continuous speech recognition  
378. Interim speech results  
379. Speech recognition alternatives  
380. Speech recognition error events  
381. SpeechSynthesis API  
382. SpeechSynthesisUtterance  
383. Voice enumeration  
384. Utterance boundary events  
385. TextEncoder  
386. TextDecoder  
387. Streaming text decoding  
388. Intl.DateTimeFormat  
389. Intl.NumberFormat  
390. Intl.Collator  
391. Intl.RelativeTimeFormat  
392. Intl.ListFormat  
393. Intl.PluralRules  
394. Intl.DisplayNames  
395. Intl.Locale  
396. Intl.Segmenter  
397. Unicode normalization  
398. Bidirectional text handling  
399. Language and locale negotiation  
400. Temporal date and time API

## 17. Hardware and device connectivity
401. Web Bluetooth device chooser  
402. Bluetooth GATT services  
403. Bluetooth characteristic reads  
404. Bluetooth characteristic writes  
405. Bluetooth notifications  
406. Web USB device chooser  
407. USB interface claiming  
408. USB bulk transfers  
409. USB control transfers  
410. Web Serial port chooser  
411. Serial port configuration  
412. Serial readable streams  
413. Serial writable streams  
414. WebHID device chooser  
415. HID report descriptors  
416. HID input reports  
417. HID output reports  
418. Web NFC reader  
419. NFC NDEF read  
420. NFC NDEF write  
421. Web MIDI device access  
422. Web MIDI sysex permission  
423. Local Font Access API  
424. EyeDropper API  
425. Barcode Detection API

## 18. Data formats and computation
426. JSON parsing and serialization  
427. Structured Clone algorithm  
428. Structured cloning of Maps and Sets  
429. ArrayBuffer  
430. SharedArrayBuffer  
431. DataView  
432. Typed arrays  
433. BigInt typed arrays  
434. Compression Streams gzip  
435. Compression Streams deflate  
436. Decompression Streams  
437. WebAssembly module validation  
438. WebAssembly compilation  
439. WebAssembly instantiation  
440. WebAssembly exported functions  
441. WebAssembly linear memory  
442. WebAssembly tables  
443. WebAssembly imports and exports  
444. WebAssembly JavaScript interface  
445. WebAssembly streaming compilation  
446. WebAssembly threads  
447. WebAssembly SIMD  
448. WebAssembly exception handling  
449. WebAssembly reference types  
450. WebAssembly garbage collection support

## 19. Performance, diagnostics, and browser introspection
451. Performance Timeline  
452. `performance.now()` timing  
453. User Timing marks  
454. User Timing measures  
455. Navigation Timing  
456. Resource Timing  
457. Server Timing  
458. Paint Timing  
459. Largest Contentful Paint observation  
460. First Input Delay legacy observation  
461. Event Timing observation  
462. Layout Shift observation  
463. Long Tasks observation  
464. Long Animation Frames observation  
465. Element Timing observation  
466. PerformanceObserver supported entry types  
467. Memory pressure signals  
468. `navigator.userAgentData`  
469. Browser language preferences  
470. Hardware concurrency estimate  
471. Device memory estimate  
472. Connection save-data preference  
473. Online and offline events  
474. Permission state inspection  
475. Feature Policy inspection

## 20. Browser UI, payment, and specialized APIs
476. Payment Request API  
477. Payment method capability query  
478. Payment response completion  
479. Credential Management API  
480. Public Key Credential creation  
481. Public Key Credential assertion  
482. Launch Queue API  
483. Launch parameters  
484. Window Controls Overlay  
485. Window Management API  
486. Screen Details API  
487. Document Picture-in-Picture API  
488. Popover API  
489. HTML dialog element  
490. View Transitions API  
491. Speculation Rules  
492. Prerender activation  
493. Topics API availability  
494. Private State Tokens availability  
495. Digital Credentials API availability  
496. Web Identity / FedCM  
497. Web Locks API  
498. Idle Detection API  
499. Reporting API reports  
500. Browser capability and permission matrix

## 21. Additional DOM, forms, and input capabilities
501. `ElementInternals` form association  
502. Form-associated custom element reset callback  
503. Form-associated custom element state restoration  
504. `formdata` event submission payloads  
505. `requestSubmit()` validation flow  
506. `submit()` direct form submission  
507. `checkValidity()` form validation  
508. `setCustomValidity()` validation messages  
509. `ValidityState` constraint inspection  
510. `labels` associated label collection  
511. `:valid` and `:invalid` states  
512. `:user-valid` and `:user-invalid` states  
513. `:required` and `:optional` states  
514. `:placeholder-shown` state  
515. `:focus-visible` focus styling  
516. `:focus-within` focus containment  
517. `:read-only` and `:read-write` states  
518. `:enabled` and `:disabled` states  
519. `:checked` and `:indeterminate` states  
520. `:target` URL fragment selection  
521. `:empty` element selection  
522. `:defined` custom element state  
523. `:host` shadow host selector  
524. `::slotted()` slot content styling  
525. `::part()` shadow part styling

## 22. Additional CSS layout and painting
526. CSS multi-column layout  
527. CSS writing modes  
528. CSS ruby annotations  
529. CSS shape-outside text flow  
530. CSS clip-path geometry  
531. CSS blend modes  
532. CSS filter functions  
533. CSS backdrop filters  
534. CSS scroll snapping  
535. CSS overscroll behavior  
536. CSS scroll anchoring  
537. CSS scrollbar styling  
538. CSS overscroll affordances  
539. CSS sticky positioning  
540. CSS fixed positioning  
541. CSS subgrid row tracks  
542. CSS masonry layout experiment  
543. CSS intrinsic sizing keywords  
544. CSS fit-content sizing  
545. CSS min-content and max-content sizing  
546. CSS aspect-ratio sizing  
547. CSS box-sizing model  
548. CSS border-image painting  
549. CSS `paint()` worklet integration  
550. CSS `@starting-style` transitions

## 23. Additional HTML platform features
551. HTML `popover` attribute  
552. Popover light-dismiss behavior  
553. Popover invoker relationships  
554. Popover toggle events  
555. Dialog `closedby` behavior  
556. Dialog `returnValue` handling  
557. Modal inert background behavior  
558. `inert` subtree interaction control  
559. HTML autofocus processing  
560. `enterkeyhint` virtual keyboard hint  
561. `virtualkeyboardpolicy` editing hint  
562. `inputmode` input method selection  
563. `autocomplete` token behavior  
564. `dirname` direction submission  
565. `loading="lazy"` image loading  
566. `fetchpriority` resource prioritization  
567. `decoding="async"` image decode hint  
568. `srcset` responsive image selection  
569. `<picture>` art direction  
570. `<source>` media selection  
571. `<track>` captions and subtitles  
572. `<details name>` exclusive disclosure groups  
573. `<search>` semantic search region  
574. `<data>` machine-readable values  
575. `<time datetime>` machine-readable dates

## 24. ECMAScript language and module capabilities
576. JavaScript modules with static imports  
577. Dynamic `import()` expressions  
578. Import maps  
579. JSON module imports  
580. Top-level `await` in modules  
581. `Promise.all()` concurrency  
582. `Promise.allSettled()` result collection  
583. `Promise.any()` first success  
584. `Promise.race()` first settlement  
585. `Promise.withResolvers()` deferred resolution  
586. Async generators  
587. Async iteration protocol  
588. Iterator helpers  
589. Generator functions  
590. `yield*` delegation  
591. Private class fields  
592. Private class methods  
593. Static class initialization blocks  
594. Class inheritance and `super`  
595. Decorator syntax support  
596. Optional chaining  
597. Nullish coalescing  
598. Logical assignment operators  
599. BigInt arithmetic  
600. `WeakRef` and finalization registry

## 25. JavaScript built-ins and data structures
601. `Map` insertion order  
602. `Set` uniqueness  
603. `WeakMap` weak-key storage  
604. `WeakSet` weak object membership  
605. `Object.groupBy()` grouping  
606. `Map.groupBy()` grouping  
607. `Array.fromAsync()` async collection  
608. `Array.prototype.toSorted()` immutable sort  
609. `Array.prototype.toReversed()` immutable reverse  
610. `Array.prototype.with()` immutable update  
611. `Array.prototype.findLast()` reverse search  
612. `Object.hasOwn()` own property check  
613. `Object.fromEntries()` object construction  
614. `structuredClone()` deep structured copy  
615. `Error` cause chaining  
616. AggregateError reporting  
617. `Intl` locale-sensitive formatting  
618. `Intl.Segmenter` text segmentation  
619. `Intl.DurationFormat` duration formatting  
620. `Intl.NumberFormat` unit formatting  
621. RegExp Unicode property escapes  
622. RegExp named capture groups  
623. RegExp lookbehind assertions  
624. `String.prototype.replaceAll()` replacement  
625. `Symbol.dispose` resource disposal

## 26. Additional network and request features
626. Fetch request priority hints  
627. Fetch integrity metadata  
628. Fetch redirect modes  
629. Fetch cache modes  
630. Fetch credentials modes  
631. Fetch keepalive limits  
632. Fetch upload streams  
633. Fetch response body cancellation  
634. `ReadableStream.tee()` branching  
635. `ReadableStream.pipeThrough()` pipelines  
636. `TransformStream` processing  
637. `WritableStream` sinks  
638. BYOB readable byte streams  
639. `AbortSignal.any()` combined cancellation  
640. `AbortSignal.timeout()` deadline cancellation  
641. HTTP/2 browser request negotiation  
642. HTTP/3 browser request negotiation  
643. DNS-prefetch resource hints  
644. Preconnect resource hints  
645. Prefetch resource hints  
646. Module preload hints  
647. Early Hints response support  
648. Priority Hints `fetchpriority`  
649. WebSocket compression negotiation  
650. WebTransport congestion and stream APIs

## 27. Additional security and privacy controls
651. Subresource Integrity verification  
652. Cross-origin script integrity  
653. `Origin-Agent-Cluster` isolation  
654. `SameSite` cookie behavior  
655. `HttpOnly` cookie protection  
656. `Secure` cookie restriction  
657. Partitioned cookies (CHIPS)  
658. Cookie prefixes `__Host-` and `__Secure-`  
659. Cookie Store change events  
660. Storage Access API  
661. Federated Credential Management (FedCM)  
662. Permissions Policy allowlists  
663. CSP nonce-based script execution  
664. CSP hash-based script execution  
665. CSP report-only mode  
666. Trusted Types default policy  
667. Trusted Types script policy  
668. Sanitizer safe HTML fragment  
669. Cross-site document isolation  
670. Private Network Access checks  
671. Private State Tokens  
672. Privacy Sandbox Topics interface  
673. Global Privacy Control signal  
674. Do Not Track legacy signal  
675. `Sec-Fetch-*` request metadata

## 28. Additional WebAssembly capabilities
676. `WebAssembly.Module` construction  
677. `WebAssembly.Instance` construction  
678. `WebAssembly.compile()` compilation  
679. `WebAssembly.compileStreaming()` streaming compilation  
680. `WebAssembly.instantiate()` instantiation  
681. `WebAssembly.instantiateStreaming()` streaming instantiation  
682. `WebAssembly.validate()` binary validation  
683. `WebAssembly.Module.imports()` import inspection  
684. `WebAssembly.Module.exports()` export inspection  
685. `WebAssembly.Module.customSections()` custom section access  
686. `WebAssembly.Memory` creation  
687. Shared WebAssembly memory  
688. WebAssembly memory growth  
689. `WebAssembly.Table` creation  
690. WebAssembly function references  
691. WebAssembly global imports and exports  
692. WebAssembly host function imports  
693. WebAssembly trap handling  
694. WebAssembly exception tags  
695. WebAssembly multi-value functions  
696. WebAssembly bulk memory operations  
697. WebAssembly reference types  
698. WebAssembly tail calls  
699. WebAssembly component model tooling support  
700. WebAssembly JavaScript Promise integration

## 29. Additional graphics and display capabilities
701. WebGL context attributes  
702. WebGL context loss and restoration  
703. WebGL shader precision formats  
704. WebGL compressed texture formats  
705. WebGL floating-point render targets  
706. WebGL instanced drawing  
707. WebGL transform feedback  
708. WebGL multiple render targets  
709. WebGL query objects  
710. WebGL asynchronous readback  
711. WebGPU limits inspection  
712. WebGPU feature inspection  
713. WebGPU error scopes  
714. WebGPU device loss handling  
715. WebGPU timestamp queries  
716. WebGPU bind groups  
717. WebGPU render bundles  
718. WebGPU canvas configuration  
719. WebGPU external texture import  
720. WebGPU storage textures  
721. Canvas `Path2D` geometry  
722. Canvas text direction  
723. Canvas compositing operations  
724. Canvas filter property  
725. Canvas context loss events

## 30. Additional imaging and video processing
726. `createImageBitmap()` crop and resize  
727. Image orientation metadata handling  
728. Image decoding color space selection  
729. ImageDecoder track selection  
730. ImageDecoder frame extraction  
731. Image capture from video tracks  
732. `ImageCapture.getPhotoCapabilities()`  
733. `ImageCapture.takePhoto()`  
734. `ImageCapture.grabFrame()`  
735. MediaStreamTrack `contentHint`  
736. MediaStreamTrack processor  
737. MediaStreamTrack generator  
738. `VideoFrame` construction  
739. `VideoFrame.copyTo()` pixel extraction  
740. `VideoFrame.clone()` frame reuse  
741. Video frame rotation metadata  
742. Video frame timestamp metadata  
743. `requestVideoFrameCallback()` timing  
744. Video playback quality metrics  
745. Video playback rate changes  
746. TextTrack cue events  
747. WebVTT cue rendering  
748. Media fragment URL targeting  
749. Media autoplay policy detection  
750. Media element `play()` promise handling

## 31. Additional audio and real-time media
751. AudioContext sample rate selection  
752. AudioContext latency hints  
753. AudioContext suspend and resume  
754. AudioWorklet module loading  
755. AudioWorklet message ports  
756. AudioWorklet parameter automation  
757. OfflineAudioContext rendering  
758. AudioNode channel configuration  
759. AudioParam automation curves  
760. AudioBuffer channel data  
761. Stereo panning with `StereoPannerNode`  
762. Spatial audio with `PannerNode`  
763. Convolution reverb with `ConvolverNode`  
764. Dynamics compression  
765. Audio destination channel count  
766. `MediaRecorder.isTypeSupported()`  
767. MediaRecorder pause and resume  
768. MediaRecorder timeslice events  
769. MediaRecorder track addition handling  
770. WebRTC echo cancellation constraints  
771. WebRTC noise suppression constraints  
772. WebRTC automatic gain control  
773. WebRTC simulcast encodings  
774. WebRTC insertable streams  
775. WebRTC encoded transform

## 32. Device access and specialized inputs
776. `navigator.usb.getDevices()`  
777. USB device filters  
778. USB alternate interface selection  
779. USB isochronous transfers  
780. USB device disconnect events  
781. Serial port discovery  
782. Serial readable stream control  
783. Serial writable stream control  
784. Serial line signaling  
785. Serial disconnect events  
786. HID device filters  
787. HID collection inspection  
788. HID report parsing  
789. HID device disconnect events  
790. Bluetooth device filters  
791. Bluetooth service discovery  
792. Bluetooth characteristic notifications  
793. Bluetooth GATT disconnect events  
794. NFC scan start and stop  
795. NFC record type handling  
796. NFC serial record parsing  
797. Web MIDI input connection events  
798. Web MIDI timestamped output  
799. MIDI message parsing  
800. Local font metadata access

## 33. Additional sensors and environment signals
801. Sensor permission policy checks  
802. Sensor frequency configuration  
803. Sensor `activate` event  
804. Sensor `reading` event  
805. Sensor error events  
806. Accelerometer measurement interval  
807. Linear acceleration measurement  
808. Gravity vector measurement  
809. Gyroscope angular velocity  
810. Absolute orientation quaternion  
811. Relative orientation quaternion  
812. Magnetometer field values  
813. Ambient illumination readings  
814. Device orientation permission prompt  
815. Device motion permission prompt  
816. Device motion acceleration data  
817. Device motion rotation rates  
818. Screen orientation change event  
819. Screen orientation lock rejection  
820. Geolocation maximum age option  
821. Geolocation high-accuracy option  
822. Geolocation timeout behavior  
823. Geolocation permission revocation  
824. `navigator.connection` change events  
825. Data saver preference signal

## 34. Additional storage and filesystem behaviors
826. IndexedDB key ranges  
827. IndexedDB compound indexes  
828. IndexedDB unique indexes  
829. IndexedDB transaction durability  
830. IndexedDB transaction completion events  
831. IndexedDB blocked upgrade handling  
832. IndexedDB database deletion  
833. IndexedDB `versionchange` handling  
834. IndexedDB cursor iteration  
835. IndexedDB bulk key retrieval  
836. Cache API `addAll()`  
837. Cache API `put()` response storage  
838. Cache API `ignoreSearch` matching  
839. Cache API `ignoreVary` matching  
840. Cache API opaque response handling  
841. Cache API keys enumeration  
842. Cache API request deletion  
843. OPFS directory traversal  
844. OPFS file creation  
845. OPFS file writable stream  
846. OPFS synchronous access handle  
847. File handle permission query  
848. File handle permission request  
849. Directory handle async iteration  
850. Quota exceeded error handling

## 35. Additional offline and application lifecycle
851. Service worker install event  
852. Service worker activate event  
853. Service worker skip waiting  
854. Service worker client claim  
855. Service worker update check  
856. Service worker waiting worker state  
857. Service worker controller change  
858. Service worker navigation preload  
859. Service worker fetch routing  
860. Service worker offline fallback response  
861. Service worker cache versioning  
862. Service worker stale cache cleanup  
863. Offline status events  
864. Offline-first content shell  
865. Background queue persistence  
866. Queued request replay  
867. Background Sync registration failure  
868. Background Sync retry delivery  
869. Periodic Sync permission state  
870. Periodic Sync minimum interval  
871. Background Fetch registration  
872. Background Fetch progress events  
873. Background Fetch result retrieval  
874. Install prompt outcome handling  
875. Installed application display-mode tracking

## 36. Additional identity, payment, and sharing
876. `navigator.credentials.get()`  
877. `navigator.credentials.create()`  
878. Password credential retrieval  
879. Federated credential retrieval  
880. Public key credential availability  
881. Passkey user verification  
882. WebAuthn resident key selection  
883. WebAuthn authenticator attachment  
884. WebAuthn attestation conveyance  
885. WebAuthn assertion signature  
886. WebAuthn authenticator transports  
887. Payment Request supported methods  
888. Payment Request shipping address  
889. Payment Request shipping option  
890. Payment Request payer details  
891. Payment Request `canMakePayment()`  
892. Payment response retry  
893. Payment response completion  
894. Payment handler registration  
895. Payment Method Manifest  
896. Web Share `canShare()` validation  
897. Web Share files payload  
898. Share Target form handling  
899. Web Share cancellation outcome  
900. Protocol handler registration

## 37. Additional browser UI and window controls
901. Display mode `browser`  
902. Display mode `standalone`  
903. Display mode `minimal-ui`  
904. Display mode `fullscreen`  
905. Display mode `window-controls-overlay`  
906. Window Controls Overlay geometry  
907. Window Controls Overlay visibility event  
908. Window placement permission  
909. Multi-screen enumeration  
910. Screen available bounds  
911. Screen current orientation and scale  
912. Window segment enumeration  
913. Virtual keyboard overlay geometry  
914. Virtual keyboard show and hide  
915. Browser fullscreen change event  
916. Pointer lock change event  
917. Pointer lock error event  
918. Keyboard lock supported key list  
919. Keyboard layout map retrieval  
920. EyeDropper user cancellation  
921. Contact Picker property selection  
922. Contact Picker result privacy  
923. IdleDetector permission request  
924. IdleDetector state change event  
925. IdleDetector screen state

## 38. Accessibility and inclusive interaction
926. Accessible name computation  
927. Accessible description relationships  
928. ARIA live regions  
929. ARIA alert role announcement  
930. ARIA status role announcement  
931. ARIA progressbar value reporting  
932. `aria-current` navigation state  
933. `aria-expanded` disclosure state  
934. `aria-pressed` toggle state  
935. `aria-controls` relationship  
936. `aria-describedby` relationship  
937. `aria-labelledby` relationship  
938. Native landmark elements  
939. Heading outline navigation  
940. Keyboard-only focus traversal  
941. Skip link navigation  
942. Focus restoration after dialog close  
943. Focus trapping in modal dialogs  
944. Reduced motion media query  
945. High contrast forced colors  
946. Increased contrast preference  
947. Browser zoom and reflow behavior  
948. Text spacing override behavior  
949. Screen reader virtual cursor behavior  
950. Accessible form error announcements

## 39. Additional diagnostics and browser behavior
951. `navigator.onLine` status  
952. Online event dispatch  
953. Offline event dispatch  
954. User agent client hints  
955. User agent platform hint  
956. User agent architecture hint  
957. User agent mobile hint  
958. Browser language list  
959. Preferred color scheme  
960. Preferred contrast  
961. Forced color mode  
962. Reduced transparency preference  
963. Reduced data preference  
964. Pointer capability media query  
965. Hover capability media query  
966. Device pixel ratio  
967. Visual viewport dimensions  
968. Visual viewport resize event  
969. Visual viewport scroll event  
970. Page zoom effects  
971. Browser back-forward cache eligibility  
972. `PerformanceNavigationTiming.type`  
973. `PerformanceNavigationTiming.activationStart`  
974. Resource transfer size reporting  
975. Long task attribution

## 40. Additional emerging and specialized capabilities
976. Digital Credentials API  
977. Web Identity request mediation  
978. FedCM account chooser  
979. Topics API observation  
980. Shared Storage worklets  
981. Protected Audience API  
982. Attribution Reporting API  
983. Private Aggregation API  
984. Fenced Frames  
985. Speculation Rules document rules  
986. Speculation Rules list rules  
987. Prerender activation timing  
988. Document Policy  
989. Permissions Policy reporting  
990. Origin Trial feature availability  
991. Web Install API proposals  
992. WebNN machine learning graph  
993. WebGPU compute inference  
994. WebTransport datagram reliability  
995. WebTransport stream prioritization  
996. WebCodecs hardware acceleration hints  
997. WebCodecs encoder configuration support  
998. WebCodecs decoder configuration support  
999. WebRTC encoded transform encryption  
1000. Cross-browser API compatibility reporting
