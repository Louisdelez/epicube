import * as THREE from "three";
import { textureUrl, DEFAULT_PACK } from "./textures.js";
import { TIERS } from "./gameData.js";

const loader = new THREE.TextureLoader();

function pixelTexture(url) {
  const tex = loader.load(url);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Renders the central mineable block as a static 3/4-view textured cube with a crack overlay. */
export class BlockScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    this.camera.position.set(0, 0, 9.0); // pulled back so the block reads small, with margin

    this.scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const dir = new THREE.DirectionalLight(0xffffff, 0.9);
    dir.position.set(3, 5, 4);
    this.scene.add(dir);

    this.cube = new THREE.Mesh(
      new THREE.BoxGeometry(2, 2, 2),
      this.colorMaterials("#8a8a8a")
    );
    this.cube.rotation.set(0.32, -0.62, 0); // fixed 3/4 view (no auto-spin)
    this.scene.add(this.cube);

    this.crack = new THREE.Mesh(
      new THREE.BoxGeometry(2.02, 2.02, 2.02),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.8, depthWrite: false, alphaTest: 0.05 })
    );
    this.crack.visible = false;
    this.cube.add(this.crack);

    this.pack = DEFAULT_PACK; // bundled official textures, overridden if the player imports a pack
    this.stage = -1;
    this.punch = 0;
    this.resize();
    window.addEventListener("resize", this._onResize = () => this.resize());
    this._raf = requestAnimationFrame(this._loop = (t) => this.frame(t));
  }

  colorMaterials(hex) {
    const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(hex), roughness: 1 });
    return [m, m, m, m, m, m];
  }

  setPack(pack) { this.pack = pack; }

  setBlock(block, pack) {
    if (pack) this.pack = pack;
    const url = textureUrl(this.pack, block.tex);
    if (url) {
      const tex = pixelTexture(url);
      const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 1 });
      this.cube.material = [mat, mat, mat, mat, mat, mat];
    } else {
      this.cube.material = this.colorMaterials(TIERS[block.tier].color);
    }
    this.setStage(-1);
    this.punch = 1;
  }

  setStage(stage) {
    if (stage === this.stage) return;
    this.stage = stage;
    if (stage < 0) { this.crack.visible = false; return; }
    const url = textureUrl(this.pack, "destroy_stage_" + stage);
    if (url) {
      this.crack.material.map = pixelTexture(url);
      this.crack.material.needsUpdate = true;
      this.crack.visible = true;
    } else {
      this.crack.visible = false; // no crack texture available without a pack
    }
  }

  resize() {
    const w = this.canvas.clientWidth || 300;
    const h = this.canvas.clientHeight || 300;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  frame(t) {
    const dt = this._last ? (t - this._last) / 1000 : 0;
    this._last = t;
    if (this.punch > 0) {
      this.punch = Math.max(0, this.punch - dt * 4);
      const s = 1 + this.punch * 0.12;
      this.cube.scale.set(s, s, s);
    }
    this.renderer.render(this.scene, this.camera);
    this._raf = requestAnimationFrame(this._loop);
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    window.removeEventListener("resize", this._onResize);
    this.renderer.dispose();
  }
}
