# Exposure Lab by Film Skool

A standalone, browser-based learning studio for **Film Skool by Fusion Flix — Episode 3: Understanding the Exposure Triangle**. Built with React, TypeScript, Vite, Tailwind CSS, original SVG illustrations and locally bundled fonts. No accounts, backend or external data services are required.

## Run and build

```sh
npm install
npm run dev
```

```sh
npm run lint
npm run build
```

The production site is generated in `dist/` and can be served by a static web host.

## Learning modules

- **Exposure Overview:** a labeled camera cutaway, incoming light rays, exposure-time indicator, separate ISO signal display and interactive exposure triangle.
- **Aperture:** eight individually animated iris blades, all eight requested f-stops, opening presets and simplified background blur.
- **Shutter:** slowed-down exposure timing, a moving subject, adjustable capture frame rate and shutter choices limited by the frame interval.
- **ISO:** signal processing after capture, unchanged incoming light and illustrative shadow noise.
- **Scene Light:** a dimmable lamp and window illumination that change actual light input.
- **Compare:** independent A/B settings snapshots, four-parameter readouts and per-version reset. Unsaved versions show live settings.
- **Challenges:** three experiments with hints, evaluated results and explanations of the trade-offs.
- **Stops:** animated light units and a 25 fps capture example comparing 1/100 and 1/50 second.

Every module has a guided demonstration with pause, resume, replay and exit. Moving a slider or choosing a preset takes manual control immediately. Current settings and saved versions are kept in local storage when available.

## Slide Mode and external recording

Enter Slide Mode from the sidebar or press **S**. The presentation canvas preserves 16:9 while fitting the available viewport. Choose a light, dark or solid-green background and an illustration-plus-preview, illustration-only or preview-only layout.

| Key | Action |
| --- | --- |
| S | Enter or exit Slide Mode |
| H | Hide or restore slide controls and labels |
| F | Toggle browser fullscreen in Slide Mode |
| Escape | Close the current dialog, presentation or guide |
| Left / right arrow | Adjust the focused slider |
| ? | Open the lab guide |

A small reveal button remains available when controls are hidden. Settings survive entering and exiting the presentation. For a 1920×1080 capture, use a supporting display/browser, fullscreen, hidden controls and an external screen recorder. **The lab does not record or export video.**

## Simulation model

The teaching model separates the light arriving at the sensor from the subsequent image-brightness adjustment. Relative sensor irradiance is proportional to scene illumination divided by the square of the f-number. Collected light also scales with exposure time. ISO affects the signal stage, not the incoming rays. A compressed display response keeps changes visible across a wide range of settings.

Motion blur scales with exposure time; the ball animation speed does not. Background blur and noise are intentionally illustrative, not camera-specific measurements. The shutter diagram is a slowed-down timing gate, not a claim about the physical shutter mechanism in every camera.

## Verification

The production build was exercised in Chromium with 58 checks covering the simulations, all guided demos, snapshots and persistence, challenge outcomes, recording layouts, fullscreen, keyboard controls and mobile navigation. Responsive dimensions were checked from 320×700 to 1920×1080.

To repeat the browser checks with Python Playwright and Chromium available:

```sh
npm run build
python tests/verify_lab.py
```

The verification script serves built assets through Playwright request routing, without starting a web server.
