import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import { Color4, Color3 } from "@babylonjs/core/Maths/math.color";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { ArcRotateCamera } from "@babylonjs/core/Cameras/arcRotateCamera";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { DirectionalLight } from "@babylonjs/core/Lights/directionalLight";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import { ImportMeshAsync } from "@babylonjs/core/Loading/sceneLoader";
import "@babylonjs/loaders/glTF";

const canvas = document.getElementById("stage");
const clipsEl = document.getElementById("clips");
const toggleBtn = document.getElementById("toggle");
const statusEl = document.getElementById("status");

const engine = new Engine(canvas, true, { preserveDrawingBuffer: true, stencil: true });
const scene = new Scene(engine);
scene.clearColor = new Color4(0.965, 0.957, 0.937, 1);

const camera = new ArcRotateCamera("camera", Math.PI / 2, Math.PI / 2.35, 3.2, new Vector3(0, 0.9, 0), scene);
camera.attachControl(canvas, true);
camera.wheelDeltaPercentage = 0.01;
camera.minZ = 0.05;
camera.lowerRadiusLimit = 1.1;
camera.upperRadiusLimit = 10;

const hemi = new HemisphericLight("hemi", new Vector3(0, 1, 0), scene);
hemi.intensity = 1.05;
hemi.groundColor = new Color3(0.45, 0.45, 0.48);

const key = new DirectionalLight("key", new Vector3(-0.6, -1.2, -0.7), scene);
key.position = new Vector3(3, 5, 3);
key.intensity = 1.3;

const ground = MeshBuilder.CreateDisc("ground", { radius: 2.2, tessellation: 48 }, scene);
ground.rotation.x = Math.PI / 2;
const groundMat = new StandardMaterial("groundMat", scene);
groundMat.diffuseColor = new Color3(0.91, 0.9, 0.87);
groundMat.specularColor = Color3.Black();
ground.material = groundMat;

let groups = [];
let activeGroup = null;
let paused = false;

function playGroup(target) {
  if (!target) return;
  for (const g of groups) {
    if (g !== target) g.stop();
  }
  activeGroup = target;
  activeGroup.start(true, 1.0, activeGroup.from, activeGroup.to, false);
  if (paused) activeGroup.pause();

  for (const btn of clipsEl.querySelectorAll("button")) {
    btn.setAttribute("aria-pressed", btn.dataset.clip === activeGroup.name ? "true" : "false");
  }
  statusEl.textContent = `${activeGroup.name} (keys 1-${groups.length}, Space to pause)`;
}

async function boot() {
  try {
    const result = await ImportMeshAsync("/models/orbit.glb", scene);
    groups = result.animationGroups;

    // Frame the camera cleanly on the loaded character.
    const root = result.meshes[0];
    if (root) {
      const bounds = root.getHierarchyBoundingVectors(true);
      const center = bounds.min.add(bounds.max).scale(0.5);
      const size = bounds.max.subtract(bounds.min);
      camera.target = center;
      camera.radius = Math.max(size.length() * 1.45, 2.2);
    }

    for (const g of groups) {
      g.stop();
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.clip = g.name;
      btn.textContent = g.name;
      btn.addEventListener("click", () => playGroup(g));
      clipsEl.appendChild(btn);
    }

    const idle = groups.find((g) => g.name.toLowerCase() === "idle") ?? groups[0];
    if (idle) {
      playGroup(idle);
    } else {
      statusEl.textContent = "Loaded orbit.glb (no animation clips found)";
    }
  } catch (err) {
    statusEl.textContent = `Failed to load orbit.glb: ${err instanceof Error ? err.message : String(err)}`;
  }
}

toggleBtn.addEventListener("click", () => {
  if (!activeGroup) return;
  paused = !paused;
  if (paused) {
    activeGroup.pause();
    toggleBtn.textContent = "Resume";
  } else {
    activeGroup.restart();
    toggleBtn.textContent = "Pause";
  }
});

window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    toggleBtn.click();
    return;
  }
  const idx = Number(e.key) - 1;
  if (Number.isInteger(idx) && idx >= 0 && idx < groups.length) {
    playGroup(groups[idx]);
  }
});

window.addEventListener("resize", () => engine.resize());

engine.runRenderLoop(() => {
  scene.render();
});

boot();
