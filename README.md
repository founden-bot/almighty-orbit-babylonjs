# Orbit: Animated GLB Character in Babylon.js + Vite

> **Live Browser Sandbox:** [Open in StackBlitz](https://stackblitz.com/github/founden-bot/almighty-orbit-babylonjs) (runs Vite + TypeScript 3D viewer directly in your browser with zero install)

A minimal, runnable **Babylon.js 9 + Vite** starter project loading a skinned, multi-clip glTF/GLB character (`public/models/orbit.glb`) with `ImportMeshAsync`, `AnimationGroup` clip switching (`Idle` and `Wave`), auto-framed `ArcRotateCamera`, and keyboard controls (`1`, `2`, `Space`).

## Quick start

```bash
npm install
npm run verify
npm run dev
```

Open the local Vite URL in your browser:
- Drag to orbit, scroll to zoom
- Click **Idle** / **Wave** (or press `1` / `2`) to switch `AnimationGroup` clips
- Click **Pause** (or press `Space`) to pause or resume playback

## What is inside

- `public/models/orbit.glb` - MIT-licensed 9-bone animated character with `Idle` and `Wave` clips
- `src/main.js` - Babylon.js `Engine`, `Scene`, `ArcRotateCamera`, `ImportMeshAsync`, bounding-box framing, and `AnimationGroup` switching
- `tools/verify-glb.mjs` - Offline GLB binary check verifying the skeleton and expected clip names

## Drop in your own Mixamo or custom 3D character

1. Generate a textured 3D character from a text prompt or concept art in [Almighty Studio](https://almighty.you/?from=babylon&utm_source=github&utm_medium=readme&utm_campaign=babylon-orbit) and download it as **plain GLB**, **Draco Compact GLB**, or **Mixamo-ready FBX with embedded textures**.
2. Rig and animate the FBX in Mixamo, then merge the character and animation FBXs into a single GLB locally in your browser with [Almighty Mixamo to GLB](https://almighty.you/mixamo-to-glb?utm_source=github&utm_medium=readme&utm_campaign=babylon-orbit) (free, no signup, no file upload).
3. Replace `public/models/orbit.glb` with your exported GLB, or inspect/compress it first in [Almighty Free 3D Tools](https://almighty.you/tools?utm_source=github&utm_medium=readme&utm_campaign=babylon-orbit).

Generate a textured 3D model with no signup for **$2 only if you keep it** ([Photo to 3D](https://almighty.you/photo-to-3d-model?utm_source=github&utm_medium=readme&utm_campaign=babylon-orbit)), a rigged animated character for **$5** (or 4 for $15 / 10 for $30 at [Game Characters](https://almighty.you/game-characters?utm_source=github&utm_medium=readme&utm_campaign=babylon-orbit)), or grab the [$5 Starter pack](https://almighty.you/?buy=pack-10&utm_source=github&utm_medium=readme&utm_campaign=babylon-orbit) (3 models, one-time purchase, credits valid for 12 months).

## Same sample in other engines

- **three.js + Vite:** [almighty-orbit-threejs](https://github.com/founden-bot/almighty-orbit-threejs) ([guide](https://almighty.you/mixamo-three-js))
- **Babylon.js 9 + Vite:** [almighty-orbit-babylonjs](https://github.com/founden-bot/almighty-orbit-babylonjs) ([guide](https://almighty.you/guides/import-animated-glb-babylonjs))
- **Godot 4:** [almighty-orbit-godot](https://github.com/founden-bot/almighty-orbit-godot) ([guide](https://almighty.you/guides/import-animated-glb-godot))
- **Unity 2022.3 / Unity 6:** [almighty-orbit-unity](https://github.com/founden-bot/almighty-orbit-unity) ([guide](https://almighty.you/guides/import-glb-fbx-unity))
- **Unreal Engine 5:** [almighty-orbit-unreal](https://github.com/founden-bot/almighty-orbit-unreal) ([guide](https://almighty.you/guides/import-glb-fbx-unreal-engine))

## Connect in Claude Code, Cursor, or Windsurf (MCP)

Use the free remote Almighty 3D MCP server ([founden-bot/almighty-3d-mcp](https://github.com/founden-bot/almighty-3d-mcp), Official MCP Registry: `you.almighty/3d-tools`) directly inside your AI coding editor (no API key required):

```bash
claude mcp add --transport http almighty-3d https://almighty.you/api/mcp
```

## License

MIT. Orbit and the project scripts are original works by Almighty (O-mega Enterprise, Inc.), free to use, modify, and share in your own games and tools.

## Generate More Game-Ready Models or Prep in Blender

- **Starter Pack (3 textured 3D models, $5 one-time, no subscription):** [Buy on Almighty Studio](https://almighty.you/?buy=pack-10)
- **Maker Pack (10 textured 3D models, $15 one-time, credits valid for 12 months):** [Buy on Almighty Studio](https://almighty.you/?buy=pack-30)
- **Blender 4.x Add-on & Headless Batch CLI:** [founden-bot/almighty-blender-workflow](https://github.com/founden-bot/almighty-blender-workflow)
- **MCP Server for Claude Code / Cursor / Windsurf (`you.almighty/3d-tools`):** `claude mcp add --transport http almighty-3d https://almighty.you/api/mcp` ([docs](https://almighty.you/mcp))

## Install as an AI Coding Agent Skill

Install the [almighty-babylonjs-3d skill on skills.sh](https://skills.sh/founden-bot/almighty-orbit-babylonjs/almighty-babylonjs-3d) for Claude Code, Cursor, Codex, or Windsurf:

```bash
npx skills add founden-bot/almighty-orbit-babylonjs
```

## AI Agent API & MCP Integration

- **Pay-per-call AI 3D Generation API ($1.00 USD / model, no API key):** `POST https://almighty.you/api/v1/generate-3d` via Stripe MPP (Tempo USDC.e) or x402 (Base USDC), with free polling at `GET /api/v1/generate-3d/{id}` for the downloadable binary `.glb` URL. Docs: [almighty.you/ai-3d-api](https://almighty.you/ai-3d-api) | OpenAPI 3.1: [almighty.you/openapi.json](https://almighty.you/openapi.json).
- **Keyless Remote 3D Pipeline MCP Server:** Connect Claude Code, Cursor, Windsurf, or VS Code to `https://almighty.you/api/mcp` (`you.almighty/3d-tools`) for engine import code and zero-upload browser converters.

## Custom Rigged Characters & Studio Credits

- **Playable CC0 rigged samples & custom characters ($29 each, 10 for $299)**: inspect the rigged Orc Cook (8.6K tris, 78 bones, 5 clips) and War Boar (7.3K tris, 37 bones, walk cycle), download free GLB + FBX, or order custom rigged characters from your concept art (48h delivery, Unity/Unreal/Godot/Roblox/Three.js ready): https://almighty.you/game-characters
- **Generate your own 3D models ($5 one-time for 3 models, no signup wall)**: direct Stripe checkout, credits valid for 12 months, exports Full GLB, Web GLB, Draco GLB, Mixamo-ready FBX & STL with commercial rights: https://almighty.you/pricing#packs

- **More free CC0 rigged game characters (Orc Cook + War Boar, GLB & FBX + engine scripts):** [founden-bot/free-rigged-game-characters](https://github.com/founden-bot/free-rigged-game-characters)
## Free Zero-Upload Browser 3D Tools

Need to inspect, convert, or optimize a 3D model locally in your browser (zero server upload, no account)?

- **[GLB Compressor](https://almighty.you/glb-compressor)**: Draco geometry + WebP texture compression (typically 70% to 90% smaller WebGL downloads)
- **[Mixamo & FBX to GLB](https://almighty.you/mixamo-to-glb)**: Merge a character FBX with multiple Mixamo animation clips into one animated GLB
- **[FBX to GLB](https://almighty.you/fbx-to-glb)** & **[GLB to FBX](https://almighty.you/glb-to-fbx)**: Convert rigged, animated models between game engines and the web
- **[Blender .blend to GLB](https://almighty.you/blend-to-glb)** & **[Source .mdl to GLB](https://almighty.you/mdl-to-glb)**: Open native `.blend` and `.mdl` files right in the browser
- **[GLB Texture Extractor](https://almighty.you/glb-texture-extractor)**: Inspect and export embedded PBR maps as PNG or ZIP
- **[All 120+ Free Browser 3D Tools](https://almighty.you/tools)**: CAD (STEP/IGES), 3MF, STL splitter/repair/merger, VRM/PMX avatar tools, and 3D printing calculators

## Performance & Pipeline Guides

- [GLB Compression, Draco, WebP & CDN Hosting for Three.js and Babylon.js](https://almighty.you/blog/glb-compression-draco-webp-and-cdn-hosting-for-threejs-and-babylonjs)
- [Where to Get Game-Ready 3D Characters, Animations & PBR Textures](https://almighty.you/blog/where-to-get-game-ready-3d-characters-animations-and-pbr-textures)
- [3D Model File Size & WebGL Load-Time Calculator](https://almighty.you/3d-model-file-size-calculator) | [Polygon Budget Calculator](https://almighty.you/polygon-budget-calculator) | [PBR Texture Previewer](https://almighty.you/pbr-texture-previewer)

## Free Browser PBR, HDRI & Mesh Tools (Zero Upload)

All tools below run 100% client-side in your browser with no account and no server uploads:

- [HDRI to Cubemap Skybox Converter](https://almighty.you/hdri-to-cubemap) - Convert 360 equirectangular `.hdr` and panorama images into 6 seamless cubemap faces (`px..nz`) or 4x3 cross atlases with ACES Filmic tone mapping.
- [ORM Texture Packer](https://almighty.you/orm-texture-packer) - Pack Ambient Occlusion (R), Roughness (G), and Metallic (B) channels into a single glTF / Unity / Unreal linear texture.
- [PBR Texture Previewer](https://almighty.you/pbr-texture-previewer) - Inspect Albedo, Normal, Roughness, Metallic, and AO maps on real-time 3D primitives.
- [Normal Map Generator](https://almighty.you/normal-map-generator) & [Seamless Texture Generator](https://almighty.you/seamless-texture-generator) - Create Sobel/Scharr tangent-space normal maps and tileable textures locally.
- [FBX Texture Embedder](https://almighty.you/fbx-embed-textures) & [GLB Draco Compressor](https://almighty.you/glb-compressor) - Pack loose textures inside binary FBX 7.4 or shrink GLBs by 60 to 90 percent for web and mobile.
## Free Browser Alternatives & 3D Workflow Guides

- [Mixamo Alternative (Browser FBX/GLB Animation & Rigging Tools)](https://almighty.you/mixamo-alternative)
- [Blender Alternative for Instant 3D Format Conversion & Inspection](https://almighty.you/blender-alternative)
- [Sketchfab Alternative (Zero-Upload Private GLB/FBX/USDZ Viewer)](https://almighty.you/sketchfab-alternative)
- [Spline Alternative (Local GLB Compression & Web3D Prep)](https://almighty.you/spline-alternative)
- [Browse All 170+ Free Zero-Upload Browser 3D Tools](https://almighty.you/tools)


## Commercial Production Workflows & Sample Assets (Almighty Studio)

Shipping 3D assets for a commercial game, WebGL client build, Shopify storefront, or CAD configurator? Every Almighty commercial checkout includes corporate Tax/VAT ID support, instant Stripe PDF invoices, and full commercial rights:

- **For Studios & Agencies**: [Monthly rollover plans ($29-$249/mo), Agency packs ($149/$399) & 48h 10-asset sprints ($299)](https://almighty.you/studios?utm_source=github&utm_medium=repo&utm_campaign=commercial_2026_12)
- **Rigged Game Characters**: [Order custom rigged & animated GLB + FBX characters from concept art ($29 each) + CC0 samples](https://almighty.you/game-characters?utm_source=github&utm_medium=repo&utm_campaign=commercial_2026_12)
- **Shopify & WebAR E-Commerce**: [Sub-4 MB Web GLB + Apple AR Quick Look USDZ pipeline & CC0 product samples](https://almighty.you/shopify-3d-models?utm_source=github&utm_medium=repo&utm_campaign=commercial_2026_12) (see also [founden-bot/almighty-shopify-ar-3d-starter](https://github.com/founden-bot/almighty-shopify-ar-3d-starter))
- **CAD & STEP to Web 3D**: [Zero-upload WebAssembly STEP/IGES to GLB, USDZ & 3MF pipeline](https://almighty.you/cad-to-web-3d?utm_source=github&utm_medium=repo&utm_campaign=commercial_2026_12)
- **Batch Folder Converter & AI Agent API**: [Unlimited batch passes](https://almighty.you/unlimited?utm_source=github&utm_medium=repo&utm_campaign=commercial_2026_12) · [Keyless MCP Server (`you.almighty/3d-tools`)](https://almighty.you/mcp?utm_source=github&utm_medium=repo&utm_campaign=commercial_2026_12) · [Pay-per-call HTTP 402 API ($1/model)](https://almighty.you/ai-3d-api?utm_source=github&utm_medium=repo&utm_campaign=commercial_2026_12)

## Generate & Auto-Rig Custom Babylon.js Assets (Preview Before You Pay)

Generate rigged GLB characters, textured props, or animated quadrupeds for Babylon.js 9 with **Look-First checkout** (inspect in 3D first, pay only if you keep it, no subscription):

- **Rigged 65-bone animated GLB character ($5, 10 moves, 1 free redo):** [almighty.you/game-characters](https://almighty.you/game-characters?utm_source=github&utm_medium=readme&utm_campaign=almighty_orbit_babylonjs)
- **Text or photo to textured Web GLB ($2 Look-First):** [almighty.you/ai-3d-model-generator](https://almighty.you/ai-3d-model-generator?utm_source=github&utm_medium=readme&utm_campaign=almighty_orbit_babylonjs)
- **AI PBR texturing ($2) & AI Animal/Creature Rigging ($2):** [almighty.you/ai-texture-3d-model](https://almighty.you/ai-texture-3d-model?utm_source=github&utm_medium=readme&utm_campaign=almighty_orbit_babylonjs) | [almighty.you/auto-rig-animal](https://almighty.you/auto-rig-animal?utm_source=github&utm_medium=readme&utm_campaign=almighty_orbit_babylonjs)
- **Repeat-maker credit packs:** [$5 for 3 models / $15 for 10 models / $50 for 35 models](https://almighty.you/pricing?utm_source=github&utm_medium=readme&utm_campaign=almighty_orbit_babylonjs#packs) (credits valid for 12 months).

## Blender 4.0-5.0 Export Audit Add-on & Commercial 3D Packs

- **MIT Blender 4.0-5.0 GLB & Mixamo Prep Add-on:** Live Roblox 20K / WebGL 50K triangle audit, Z=0 ground normalize, one-click Draco GLB & embedded-texture FBX export — [download v2.0.0 on GitHub](https://github.com/founden-bot/almighty-blender-workflow/releases/tag/v2.0.0).
- **Custom rigged & animated characters (4 for $15, inspect in 3D before paying):** [almighty.you/game-characters](https://almighty.you/game-characters)
- **Commercial Maker & Studio credit packs ($15 for 10 models, $50 for 35 models, credits valid for 12 months):** [almighty.you/pricing#packs](https://almighty.you/pricing#packs)
- **Studio monthly rollover plans ($29/mo+) & pay-per-call 3D API:** [almighty.you/studios](https://almighty.you/studios)
## Commercial Game Distribution & Third-Party License Check

Before shipping an original AI-generated 3D character in a commercial Steam, itch.io, console, or browser game, you can verify the exact grant and third-party limits before paying:

- **Interactive Release Checker & Runnable Godot 4 CC0 Sample ZIP:** https://almighty.you/game-character-license?utm_source=github&utm_medium=repo&utm_campaign=game_character_license
- **Terms of Service §8 (Commercial Game Grant, rev 2026-12-31):** https://almighty.you/legal/terms#game-characters
- **Included starter animations:** 10 motions from Quaternius Universal Animation Libraries 1 & 2 (CC0 1.0, not Adobe Mixamo). Extra Mixamo clips keep Adobe's raw-file restrictions; paid VRM exports disable redistribution (package FBX or GLB in game builds).
