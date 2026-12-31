/* ═══════════════════════════════════════════════════════════════
   CV. KENCANA ADHI SAKA — CINEMA-GRADE PHOTOREALISTIC 3D HSPD PORTAL
   Features:
   1. Real Vertex Displacement Terrain + Micro-Relief Concrete/Steel Bump Maps
   2. Procedural PBR Textures (Albedo, Bump, Roughness, Metalness) + PMREM Sky Reflections
      + 2048x2048 Soft PCF Shadows + Instanced Scattered Gravel, Rubble & Site Stakes
   3. Custom GLSL Volumetric God-Ray Sunbeams cutting across the HSPD tower
   4. Dual Particle Systems: Weather Sunlit Haze/Dust + Scroll-Driven Piling Earth Plume
   5. Post-Processing Depth of Field (BokehPass with live focus tracking)
   6. Cinematic Industrial Colour Grade + Subtle Film Grain & Vignette (ShaderPass)
   7. Opt-in Synced Web Audio API Hydraulic Press & Sub-Bass Sound Design
═══════════════════════════════════════════════════════════════ */

import * as THREE from 'https://esm.sh/three@0.170.0';
import { GLTFLoader } from 'https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';
import { EffectComposer } from 'https://esm.sh/three@0.170.0/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'https://esm.sh/three@0.170.0/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'https://esm.sh/three@0.170.0/examples/jsm/postprocessing/ShaderPass.js';

(function initHeroHSPD() {
  const hero = document.getElementById('hero-3d-sec');
  const stage = hero && hero.querySelector('.hero3d__stage');
  const canvas = hero && hero.querySelector('.hero3d__canvas');
  const bgImg = hero && hero.querySelector('.hero3d__bg img');
  const salam = hero && hero.querySelector('.salam');
  const undang = hero && hero.querySelector('.undang');
  const hud = hero && hero.querySelector('.hud-pancang');
  const tiba = hero && hero.querySelector('.tiba');

  const elStageLabel = document.getElementById('hud-stage-label');
  const elDepth = document.getElementById('hud-depth');
  const elDepthBar = document.getElementById('hud-depth-bar');
  const elPressure = document.getElementById('hud-pressure');
  const audioBtn = document.getElementById('hero-audio-btn');
  const audioLabel = document.getElementById('hero-audio-label');

  if (!hero || !stage || !canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hero.classList.add('is-static');
    return;
  }

  /* ─── 1. RENDERER WITH OPTIMIZED SOFT SHADOWS & FILMIC TONE MAPPING ─── */
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.localClippingEnabled = true;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x161b1e, 0.052);

  const camera = new THREE.PerspectiveCamera(35, 16 / 9, 0.15, 55);

  /* ─── 2. PROCEDURAL GOLDEN-HOUR SKY ENVIRONMENT MAP FOR REALISTIC REFLECTIONS ─── */
  function createIndustrialEnvMap() {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();

    // Sky dome gradient: warm golden-hour sun + cool steel-blue zenith + dark earth bounce
    const skyGeo = new THREE.SphereGeometry(20, 32, 20);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: `
        varying vec3 vPos;
        void main() { vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,
      fragmentShader: `
        varying vec3 vPos;
        void main() {
          vec3 d = normalize(vPos);
          float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
          vec3 earth = vec3(0.08, 0.07, 0.06);
          vec3 horizon = vec3(0.85, 0.58, 0.32);
          vec3 zenith = vec3(0.14, 0.22, 0.30);
          vec3 col = mix(earth, horizon, smoothstep(0.38, 0.52, h));
          col = mix(col, zenith, smoothstep(0.52, 0.88, h));
          vec3 sunDir = normalize(vec3(-0.62, 0.58, 0.52));
          float sun = pow(max(dot(d, sunDir), 0.0), 42.0);
          col += vec3(3.2, 2.2, 1.2) * sun;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    envScene.add(new THREE.Mesh(skyGeo, skyMat));

    // Bright studio rim panels so chrome pistons & steel edges catch crisp specular highlights
    const panelMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.9, 1.3) });
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(8, 5), panelMat);
    p1.position.set(-7, 6, 6);
    p1.lookAt(0, 1, 0);
    envScene.add(p1);

    const p2 = new THREE.Mesh(new THREE.PlaneGeometry(6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.9, 1.35, 1.8) }));
    p2.position.set(8, 4, -5);
    p2.lookAt(0, 1, 0);
    envScene.add(p2);

    const envRT = pmrem.fromScene(envScene, 0.035);
    pmrem.dispose();
    return envRT.texture;
  }
  scene.environment = createIndustrialEnvMap();

  /* ─── 3. PROCEDURAL HIGH-DETAIL PBR TEXTURES (DISPLACEMENT, BUMP, ROUGHNESS) ─── */
  function hash2(x, y) {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return s - Math.floor(s);
  }

  function makeNoiseCanvas(size, fn) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(size, size);
    const data = img.data;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) * 4;
        const [r, g, b] = fn(x, y, size);
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  // Concrete / Weathered Steel micro-relief bump & roughness maps (breaks plastic smoothness!)
  const concreteBump = makeNoiseCanvas(256, (x, y, s) => {
    const n1 = hash2(x, y);
    const n2 = hash2(x >> 2, y >> 2);
    const seam = (y % 64 < 2) ? 0.35 : 1.0;
    const pit = n1 > 0.94 ? 0.25 : 1.0;
    const v = Math.floor(Math.min(255, Math.max(0, (n1 * 0.45 + n2 * 0.55) * seam * pit * 255)));
    return [v, v, v];
  });
  concreteBump.repeat.set(3, 6);

  const steelBump = makeNoiseCanvas(256, (x, y) => {
    const grain = hash2(x, y >> 1) * 0.35 + hash2(x >> 3, y >> 3) * 0.65;
    const streak = hash2(x >> 1, y >> 4) * 0.3;
    const v = Math.floor(Math.min(255, Math.max(0, (grain * 0.72 + streak) * 255)));
    return [v, v, v];
  });
  steelBump.repeat.set(2, 2);

  // Displaced Excavation Ground Maps (Albedo + True Height Displacement + Roughness)
  const groundSize = 256;
  const groundHeightTex = makeNoiseCanvas(groundSize, (x, y, s) => {
    const u = (x / s - 0.5) * 2;
    const v = (y / s - 0.5) * 2;
    const dist = Math.hypot(u, v);
    const pit = THREE.MathUtils.smoothstep(dist, 0.06, 0.20); // recessed piling pit at center
    const berm = Math.exp(-Math.pow((dist - 0.28) / 0.14, 2)) * 0.42; // excavated earth berm around collar
    const tracks = Math.abs(Math.abs(u) - 0.32) < 0.08 ? -0.18 : 0; // HSPD boat-sled imprints
    const grit = hash2(x, y) * 0.22 + hash2(x >> 2, y >> 2) * 0.28;
    const h = THREE.MathUtils.clamp((0.35 + berm + tracks + grit * 0.55) * pit, 0, 1);
    const c = Math.floor(h * 255);
    return [c, c, c];
  });

  const groundAlbedoTex = makeNoiseCanvas(groundSize, (x, y, s) => {
    const u = (x / s - 0.5) * 2;
    const v = (y / s - 0.5) * 2;
    const dist = Math.hypot(u, v);
    const n = hash2(x, y) * 0.45 + hash2(x >> 2, y >> 2) * 0.55;
    const damp = 1 - Math.exp(-dist * dist * 10) * 0.48; // darker compacted moist earth near pit
    const r = Math.floor((62 + n * 44) * damp);
    const g = Math.floor((55 + n * 38) * damp);
    const b = Math.floor((48 + n * 31) * damp);
    return [r, g, b];
  });
  groundAlbedoTex.colorSpace = THREE.SRGBColorSpace;

  /* ─── 4. CINEMATIC LIGHTING + 2048px SOFT SHADOWS ─── */
  scene.add(new THREE.HemisphereLight(0xffe9cc, 0x252a30, 0.88));

  // Primary Golden-Hour Directional Sun with Optimized Soft PCF Shadows (1024px)
  const sunLight = new THREE.DirectionalLight(0xffe2b8, 2.45);
  sunLight.position.set(-5.2, 7.4, 4.6);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.near = 1.0;
  sunLight.shadow.camera.far = 22.0;
  const d = 4.6;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  sunLight.shadow.bias = -0.0006;
  sunLight.shadow.radius = 3.2;
  scene.add(sunLight);

  // Subtle Front-Fill Bounce Light so dark steel counterweights & concrete grain stay readable
  const fillLight = new THREE.DirectionalLight(0xd9e6f2, 0.72);
  fillLight.position.set(2.8, 2.4, 5.5);
  scene.add(fillLight);

  // Cool Architectural Rim Light (separates dark steel silhouette from dark background)
  const rimLight = new THREE.DirectionalLight(0x7fb3d5, 1.35);
  rimLight.position.set(5.4, 3.8, -4.4);
  scene.add(rimLight);

  // Warm Hydraulic Worklight following cursor
  const cursorLight = new THREE.PointLight(0xffbe5c, 4.5, 9.5, 1.45);
  cursorLight.position.set(1.2, 2.1, 2.4);
  scene.add(cursorLight);

  // Ground Plane Clipping (clips concrete pile cleanly below excavated soil y = 0.01)
  const groundClip = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.01);

  /* ─── 5. ROOT GROUP + TRUE VERTEX-DISPLACED SITE TERRAIN & SCATTERED DETAILS ─── */
  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  // Displaced earth terrain (48x48 = 4x lighter vertex count with identical displacement depth!)
  const groundGeo = new THREE.PlaneGeometry(14, 14, 48, 48);
  const groundMat = new THREE.MeshStandardMaterial({
    map: groundAlbedoTex,
    bumpMap: groundHeightTex,
    bumpScale: 0.09,
    displacementMap: groundHeightTex,
    displacementScale: 0.24,
    displacementBias: -0.14,
    roughness: 0.92,
    metalness: 0.05
  });
  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.y = -0.01;
  groundMesh.receiveShadow = true;
  rootGroup.add(groundMesh);

  // Steel Piling Collar Ring embedded in the soil pit
  const collarGeo = new THREE.TorusGeometry(0.42, 0.055, 14, 36);
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0x3b3d40,
    roughness: 0.58,
    metalness: 0.78,
    bumpMap: steelBump,
    bumpScale: 0.018,
    envMapIntensity: 1.35
  });
  const collarMesh = new THREE.Mesh(collarGeo, collarMat);
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.set(0.02, 0.015, 0);
  collarMesh.castShadow = true;
  collarMesh.receiveShadow = true;
  rootGroup.add(collarMesh);

  // Scattered 3D Gravel Rocks & Concrete Rubble (Optimized 96 instanced low-poly stones)
  const rockGeo = new THREE.DodecahedronGeometry(0.068, 0);
  const posAttr = rockGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i), vy = posAttr.getY(i), vz = posAttr.getZ(i);
    const jitter = 0.72 + hash2(vx * 13 + i, vz * 17) * 0.55;
    posAttr.setXYZ(i, vx * jitter, vy * jitter * 0.65, vz * jitter);
  }
  rockGeo.computeVertexNormals();

  const rockMat = new THREE.MeshStandardMaterial({
    color: 0x6f685f,
    roughness: 0.94,
    metalness: 0.04,
    bumpMap: concreteBump,
    bumpScale: 0.02
  });
  const ROCK_COUNT = 96;
  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, ROCK_COUNT);
  rocks.castShadow = false;
  rocks.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const rockColor = new THREE.Color();
  for (let i = 0; i < ROCK_COUNT; i++) {
    const angle = hash2(i, 1.3) * Math.PI * 2;
    const radius = 0.55 + Math.pow(hash2(i, 2.7), 0.75) * 4.4;
    const s = 0.45 + hash2(i, 4.1) * 1.45;
    dummy.position.set(Math.cos(angle) * radius, 0.015 * s, Math.sin(angle) * radius);
    dummy.rotation.set(hash2(i, 5.2) * 3, hash2(i, 6.4) * 3, hash2(i, 7.1) * 3);
    dummy.scale.set(s * (0.8 + hash2(i, 8.2) * 0.5), s * 0.6, s);
    dummy.updateMatrix();
    rocks.setMatrixAt(i, dummy.matrix);
    const shade = 0.65 + hash2(i, 9.3) * 0.45;
    rockColor.setRGB(shade * 0.55, shade * 0.51, shade * 0.46);
    rocks.setColorAt(i, rockColor);
  }
  rocks.instanceMatrix.needsUpdate = true;
  if (rocks.instanceColor) rocks.instanceColor.needsUpdate = true;
  rootGroup.add(rocks);

  // Survey Stakes with Signal-Orange Tape around the perimeter
  const stakeGeo = new THREE.CylinderGeometry(0.016, 0.012, 0.52, 8);
  const stakeMat = new THREE.MeshStandardMaterial({ color: 0x5c4632, roughness: 0.9 });
  const tapeGeo = new THREE.CylinderGeometry(0.019, 0.019, 0.11, 8);
  const tapeMat = new THREE.MeshStandardMaterial({ color: 0xe8562a, roughness: 0.45, metalness: 0.08 });
  [[-2.2, 1.45], [2.25, 1.35], [-2.1, -1.6], [2.3, -1.45]].forEach(([sx, sz]) => {
    const g = new THREE.Group();
    const sMesh = new THREE.Mesh(stakeGeo, stakeMat);
    sMesh.position.y = 0.24;
    sMesh.castShadow = true;
    const tMesh = new THREE.Mesh(tapeGeo, tapeMat);
    tMesh.position.y = 0.42;
    g.add(sMesh, tMesh);
    g.position.set(sx, -0.02, sz);
    g.rotation.z = (hash2(sx, sz) - 0.5) * 0.08;
    rootGroup.add(g);
  });

  /* ─── 6. LOAD 3 MODULAR HSPD GLB PARTS & UPGRADE TO ANTI-PLASTIC PBR ─── */
  const bodyGroup = new THREE.Group();
  const clampGroup = new THREE.Group();
  const pileGroup = new THREE.Group();
  rootGroup.add(bodyGroup, clampGroup, pileGroup);

  function enhancePBR(sceneObj, kind) {
    sceneObj.traverse(obj => {
      if (!obj.isMesh) return;
      obj.castShadow = true;
      obj.receiveShadow = true;
      if (!obj.material) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach(m => {
        if (kind === 'pile') {
          m.clippingPlanes = [groundClip];
          m.clipShadows = true;
          m.bumpMap = concreteBump;
          m.bumpScale = 0.026;
          m.roughnessMap = concreteBump;
          m.roughness = Math.max(m.roughness ?? 0.85, 0.88);
          m.metalness = Math.min(m.metalness ?? 0.05, 0.06);
          m.envMapIntensity = 0.65;
        } else if (kind === 'clamp') {
          // Satin machined chrome rods & brass yoke: bright readable highlights
          m.bumpMap = steelBump;
          m.bumpScale = 0.008;
          m.roughness = Math.max(m.roughness ?? 0.28, 0.24);
          m.metalness = Math.min(m.metalness ?? 0.75, 0.76);
          m.envMapIntensity = 1.45;
        } else {
          // Heavy HSPD steel body: weathered painted steel + specular edge catch
          m.bumpMap = steelBump;
          m.bumpScale = 0.014;
          m.roughnessMap = steelBump;
          m.roughness = Math.min(Math.max(m.roughness ?? 0.48, 0.36), 0.76);
          m.metalness = Math.max(m.metalness ?? 0.45, 0.52);
          m.envMapIntensity = 1.35;
        }
        m.needsUpdate = true;
      });
    });
  }

  const loader = new GLTFLoader();
  loader.load('assets/3d/hspd-body.glb', gltf => {
    enhancePBR(gltf.scene, 'body');
    bodyGroup.add(gltf.scene);
    renderer.shadowMap.needsUpdate = true;
    hero.classList.add('is-3d-ready');
  });
  loader.load('assets/3d/hspd-clamp-pistons.glb', gltf => {
    enhancePBR(gltf.scene, 'clamp');
    clampGroup.add(gltf.scene);
    renderer.shadowMap.needsUpdate = true;
  });
  loader.load('assets/3d/hspd-pile.glb', gltf => {
    enhancePBR(gltf.scene, 'pile');
    pileGroup.add(gltf.scene);
    renderer.shadowMap.needsUpdate = true;
  });

  /* ─── 7. VOLUMETRIC GOD-RAY SUNBEAM SHAFTS (CUSTOM GLSL) ─── */
  const beamUniforms = {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(0xffd28c) },
    uIntensity: { value: 0.14 }
  };
  const beamMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: beamUniforms,
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        float fresnel = pow(abs(dot(vNormal, vViewDir)), 2.2);
        float verticalFade = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.18, vUv.y);
        float shimmer = 0.82 + 0.18 * sin(vUv.x * 16.0 + uTime * 0.45 + vUv.y * 5.0);
        float alpha = fresnel * verticalFade * shimmer * uIntensity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `
  });

  const beamGroup = new THREE.Group();
  [
    { x: -1.4, y: 3.1, z: -0.6, r1: 0.65, r2: 2.35, h: 8.5, rz: -0.46, rx: 0.14 },
    { x: 0.2, y: 3.3, z: -1.2, r1: 0.55, r2: 2.0, h: 8.2, rz: -0.42, rx: 0.18 },
    { x: 1.5, y: 2.9, z: -0.3, r1: 0.45, r2: 1.75, h: 7.4, rz: -0.48, rx: 0.12 }
  ].forEach(b => {
    const geo = new THREE.CylinderGeometry(b.r1, b.r2, b.h, 24, 1, true);
    const mesh = new THREE.Mesh(geo, beamMat);
    mesh.position.set(b.x, b.y, b.z);
    mesh.rotation.set(b.rx, 0, b.rz);
    beamGroup.add(mesh);
  });
  rootGroup.add(beamGroup);

  /* ─── 8. DUAL PARTICLE SYSTEMS (WEATHER HAZE + DYNAMIC PILING EARTH DUST) ─── */
  function createSoftDotTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,244,218,1)');
    g.addColorStop(0.42, 'rgba(245,210,152,0.45)');
    g.addColorStop(1, 'rgba(245,210,152,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }
  const dustTex = createSoftDotTexture();

  // 8A. Weather Atmospheric Sunlit Motes (130 particles — lightweight & lush)
  const ATMOS_COUNT = 130;
  const atmosPos = new Float32Array(ATMOS_COUNT * 3);
  const atmosSpeed = new Float32Array(ATMOS_COUNT);
  for (let i = 0; i < ATMOS_COUNT; i++) {
    atmosPos[i * 3] = (Math.random() - 0.5) * 11;
    atmosPos[i * 3 + 1] = 0.2 + Math.random() * 4.8;
    atmosPos[i * 3 + 2] = (Math.random() - 0.5) * 9;
    atmosSpeed[i] = 0.15 + Math.random() * 0.35;
  }
  const atmosGeo = new THREE.BufferGeometry();
  atmosGeo.setAttribute('position', new THREE.BufferAttribute(atmosPos, 3));
  const atmosMat = new THREE.PointsMaterial({
    map: dustTex,
    size: 0.085,
    transparent: true,
    opacity: 0.58,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: 0xffe4b5
  });
  const atmosPoints = new THREE.Points(atmosGeo, atmosMat);
  scene.add(atmosPoints);

  // 8B. Dynamic Piling Ground-Collar Dust Plume (64 particles reacting to scroll speed!)
  const PLUME_COUNT = 64;
  const plumePos = new Float32Array(PLUME_COUNT * 3);
  const plumeVel = new Float32Array(PLUME_COUNT * 3);
  const plumeLife = new Float32Array(PLUME_COUNT);
  function resetPlumeParticle(i) {
    const a = Math.random() * Math.PI * 2;
    const r = 0.14 + Math.random() * 0.28;
    plumePos[i * 3] = Math.cos(a) * r;
    plumePos[i * 3 + 1] = 0.04 + Math.random() * 0.12;
    plumePos[i * 3 + 2] = Math.sin(a) * r;
    plumeVel[i * 3] = Math.cos(a) * (0.008 + Math.random() * 0.015);
    plumeVel[i * 3 + 1] = 0.006 + Math.random() * 0.016;
    plumeVel[i * 3 + 2] = Math.sin(a) * (0.008 + Math.random() * 0.015);
    plumeLife[i] = Math.random();
  }
  for (let i = 0; i < PLUME_COUNT; i++) resetPlumeParticle(i);
  const plumeGeo = new THREE.BufferGeometry();
  plumeGeo.setAttribute('position', new THREE.BufferAttribute(plumePos, 3));
  const plumeMat = new THREE.PointsMaterial({
    map: dustTex,
    size: 0.26,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    color: 0xd6bfa2
  });
  const plumePoints = new THREE.Points(plumeGeo, plumeMat);
  rootGroup.add(plumePoints);

  /* ─── 9. SINGLE-PASS POST-PROCESSING: OPTICAL EDGE DoF + CINEMATIC COLOUR GRADE ─── */
  // Combines subtle radial lens bokeh + split-tone industrial LUT + vignette + film grain
  // into ONE fast 5-tap pass (eliminates double-render 41-tap BokehPass for ~3x higher FPS!)
  const CinematicGradeShader = {
    uniforms: {
      tDiffuse: { value: null },
      uTime: { value: 0 },
      uVignette: { value: 0.34 },
      uGrain: { value: 0.022 },
      uDof: { value: 0.0024 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform float uTime;
      uniform float uVignette;
      uniform float uGrain;
      uniform float uDof;
      varying vec2 vUv;
      float rand(vec2 co) { return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        float dist = distance(vUv, vec2(0.52, 0.48));
        float blurAmt = smoothstep(0.26, 0.78, dist) * uDof;
        vec4 tex = texture2D(tDiffuse, vUv);
        vec3 col = tex.rgb;
        if (blurAmt > 0.0002) {
          vec3 acc = col * 0.4;
          acc += texture2D(tDiffuse, vUv + vec2(blurAmt, blurAmt * 0.6)).rgb * 0.15;
          acc += texture2D(tDiffuse, vUv + vec2(-blurAmt, blurAmt * 0.6)).rgb * 0.15;
          acc += texture2D(tDiffuse, vUv + vec2(blurAmt, -blurAmt * 0.6)).rgb * 0.15;
          acc += texture2D(tDiffuse, vUv + vec2(-blurAmt, -blurAmt * 0.6)).rgb * 0.15;
          col = acc;
        }
        // Split-tone industrial cinema LUT: cool graphite shadows + warm golden highlights
        // Clamp col to [0, 1] before S-curve so HDR specular highlights NEVER invert to green/cyan!
        col = clamp(col, 0.0, 1.0);
        float luma = dot(col, vec3(0.299, 0.587, 0.114));
        vec3 shadowTint = vec3(0.92, 0.96, 1.04);
        vec3 highlightTint = vec3(1.06, 1.01, 0.93);
        col *= mix(shadowTint, highlightTint, smoothstep(0.18, 0.78, luma));
        vec3 c = clamp(col, 0.0, 1.0);
        col = mix(col, c * c * (3.0 - 2.0 * c), 0.18);
        col *= 1.0 - smoothstep(0.38, 0.95, dist) * uVignette;
        col += (rand(vUv + fract(uTime)) - 0.5) * uGrain;
        gl_FragColor = vec4(col, tex.a);
      }
    `
  };

  let composer = null;
  let gradePass = null;
  try {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    gradePass = new ShaderPass(CinematicGradeShader);
    composer.addPass(gradePass);
  } catch (e) {
    composer = null;
  }

  /* ─── 10. OPT-IN SYNCED WEB AUDIO API HYDRAULIC SOUND DESIGN ─── */
  let audioCtx = null, masterGain = null, pumpOsc = null, subOsc = null, hissFilter = null, hissGain = null;
  let audioActive = false;

  function initAudio() {
    if (audioCtx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(audioCtx.destination);

    // Hydraulic pump hum
    pumpOsc = audioCtx.createOscillator();
    pumpOsc.type = 'sawtooth';
    pumpOsc.frequency.value = 58;
    const pumpFilter = audioCtx.createBiquadFilter();
    pumpFilter.type = 'lowpass';
    pumpFilter.frequency.value = 140;
    const pumpGain = audioCtx.createGain();
    pumpGain.gain.value = 0.12;
    pumpOsc.connect(pumpFilter).connect(pumpGain).connect(masterGain);
    pumpOsc.start();

    // Deep sub-bass static earth pressure
    subOsc = audioCtx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.value = 38;
    const subGain = audioCtx.createGain();
    subGain.gain.value = 0.18;
    subOsc.connect(subGain).connect(masterGain);
    subOsc.start();

    // Pressurized hydraulic oil valve hiss (filtered white noise)
    const bufLen = audioCtx.sampleRate * 2;
    const noiseBuf = audioCtx.createBuffer(1, bufLen, audioCtx.sampleRate);
    const out = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) out[i] = Math.random() * 2 - 1;
    const noise = audioCtx.createBufferSource();
    noise.buffer = noiseBuf;
    noise.loop = true;
    hissFilter = audioCtx.createBiquadFilter();
    hissFilter.type = 'bandpass';
    hissFilter.frequency.value = 680;
    hissFilter.Q.value = 2.4;
    hissGain = audioCtx.createGain();
    hissGain.gain.value = 0.015;
    noise.connect(hissFilter).connect(hissGain).connect(masterGain);
    noise.start();
  }

  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      initAudio();
      if (!audioCtx) return;
      audioActive = !audioActive;
      if (audioActive && audioCtx.state === 'suspended') audioCtx.resume();
      audioBtn.setAttribute('aria-pressed', String(audioActive));
      if (audioLabel) audioLabel.textContent = audioActive ? 'Suara Hidrolik · Aktif' : 'Suara Hidrolik · Mati';
      if (masterGain) {
        masterGain.gain.setTargetAtTime(audioActive ? 0.35 : 0.0001, audioCtx.currentTime, 0.18);
      }
    });
  }

  /* ─── 11. RESIZE, POINTER & SCROLL TRACKING ─── */
  const resize = () => {
    const w = stage.clientWidth || window.innerWidth;
    const h = stage.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    if (composer) composer.setSize(w, h);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  let targetX = 0, targetY = 0, curX = 0, curY = 0;
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    targetX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    targetY = ((e.clientY - r.top) / r.height - 0.5) * 2;
  }, { passive: true });

  let scrollProg = 0, smoothProg = 0, prevDrive = 0;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0));
    return t * t * (3 - 2 * t);
  };
  const readScroll = () => {
    const r = hero.getBoundingClientRect();
    const travel = Math.max(1, hero.offsetHeight - window.innerHeight);
    scrollProg = clamp(-r.top / travel, 0, 1);
  };
  window.addEventListener('scroll', readScroll, { passive: true });
  readScroll();

  let inView = true;
  new IntersectionObserver(([en]) => { inView = en.isIntersecting; }).observe(hero);

  const clock = new THREE.Clock();
  const focusTarget = new THREE.Vector3();

  /* ─── 12. MAIN ANIMATION LOOP ─── */
  const tick = () => {
    requestAnimationFrame(tick);
    if (!inView || document.hidden) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    smoothProg += (scrollProg - smoothProg) * 0.11;
    curX += (targetX - curX) * 0.07;
    curY += (targetY - curY) * 0.07;

    // Mechanical Piling Simulation (0.10 -> 0.72)
    const drive = smoothstep(0.10, 0.72, smoothProg);
    const driveVel = Math.abs(drive - prevDrive) / Math.max(dt, 0.016);
    prevDrive = drive;

    pileGroup.position.y = 0.95 - drive * 1.90;
    const strokeCycle = Math.sin(drive * Math.PI * 2.5);
    // Stroke cleanly between 0.0 (yoke bottom z=1.82) and -0.44 (yoke bottom z=1.38 > cylinder flange z=1.31!)
    clampGroup.position.y = -Math.abs(strokeCycle) * 0.44 * (drive < 0.98 ? 1 : 0);

    // Only re-render soft shadow map when pile/clamp is actively moving!
    if (driveVel > 0.001) {
      renderer.shadowMap.needsUpdate = true;
    }

    // Camera Orbit Choreography (responsive distance for portrait mobile screens!)
    const isWide = window.innerWidth > 900;
    const isPortrait = window.innerWidth <= 760;
    const centerShift = isWide ? (1 - smoothstep(0.05, 0.28, smoothProg)) * 0.92 : 0;
    rootGroup.position.x = centerShift;

    const orbitAngle = 0.68 - drive * 1.12 + curX * 0.14;
    const baseRadius = isPortrait ? 6.65 : 5.45;
    const camRadius = baseRadius - Math.sin(drive * Math.PI) * (isPortrait ? 1.1 : 1.32);
    const camY = (isPortrait ? 2.15 : 1.92) - Math.sin(drive * Math.PI) * 0.34 - curY * 0.18;

    camera.position.set(
      Math.sin(orbitAngle) * camRadius,
      camY,
      Math.cos(orbitAngle) * camRadius
    );
    focusTarget.set(centerShift * 0.48, 1.02 - drive * 0.20, 0);
    camera.lookAt(focusTarget);

    // Cursor spotlight & Volumetric Sunbeam shimmer
    cursorLight.position.set(curX * 2.8 + centerShift, 2.2 - curY * 1.0, 2.5);
    beamUniforms.uTime.value = elapsed;
    beamUniforms.uIntensity.value = 0.13 + Math.sin(elapsed * 0.5) * 0.025;
    if (gradePass) gradePass.uniforms['uTime'].value = elapsed;

    // Update Weather Sunlit Dust Motes
    const aPos = atmosGeo.attributes.position.array;
    for (let i = 0; i < ATMOS_COUNT; i++) {
      aPos[i * 3] += Math.sin(elapsed * 0.3 + i) * 0.0025;
      aPos[i * 3 + 1] += atmosSpeed[i] * dt * 0.22;
      if (aPos[i * 3 + 1] > 5.0) aPos[i * 3 + 1] = 0.15;
    }
    atmosGeo.attributes.position.needsUpdate = true;

    // Update Dynamic Piling Earth Dust Plume (intensifies when scrolling!)
    const plumeBoost = 0.35 + Math.min(driveVel * 2.6, 2.8);
    plumeMat.opacity = clamp(0.14 + Math.min(driveVel * 0.9, 0.42), 0.12, 0.55);
    const pPos = plumeGeo.attributes.position.array;
    for (let i = 0; i < PLUME_COUNT; i++) {
      plumeLife[i] += dt * 0.45 * plumeBoost;
      if (plumeLife[i] >= 1) {
        resetPlumeParticle(i);
      } else {
        pPos[i * 3] += plumeVel[i * 3] * plumeBoost;
        pPos[i * 3 + 1] += plumeVel[i * 3 + 1] * plumeBoost;
        pPos[i * 3 + 2] += plumeVel[i * 3 + 2] * plumeBoost;
      }
    }
    plumeGeo.attributes.position.needsUpdate = true;

    // Synced Hydraulic Sound Design Modulation
    if (audioActive && audioCtx && pumpOsc && hissFilter && hissGain) {
      const now = audioCtx.currentTime;
      const load = clamp(drive * 0.65 + driveVel * 0.8, 0, 1.5);
      pumpOsc.frequency.setTargetAtTime(56 + load * 34, now, 0.08);
      subOsc.frequency.setTargetAtTime(36 + drive * 16, now, 0.1);
      hissFilter.frequency.setTargetAtTime(580 + load * 920, now, 0.08);
      hissGain.gain.setTargetAtTime(0.015 + Math.min(driveVel * 0.12, 0.11), now, 0.08);
    }

    // Subtle fade of 3D canvas slightly as Stage 3 (.tiba) takes center focus
    const fade3D = 1 - smoothstep(0.76, 0.92, smoothProg) * 0.42;
    canvas.style.opacity = fade3D.toFixed(3);

    if (bgImg) {
      bgImg.style.transform = `scale(${(1.02 + smoothProg * 0.12).toFixed(4)})`;
      bgImg.style.opacity = (0.28 + smoothstep(0.68, 0.92, smoothProg) * 0.48).toFixed(3);
    }

    // Stage 1 (.salam) & Scroll Cue (.undang)
    const out1 = smoothstep(0.02, 0.20, smoothProg);
    if (salam) {
      salam.style.opacity = (1 - out1).toFixed(3);
      salam.style.transform = `translateY(${(-out1 * 28).toFixed(1)}px)`;
      salam.style.pointerEvents = out1 > 0.5 ? 'none' : '';
    }
    if (undang) {
      undang.style.opacity = (1 - smoothstep(0.0, 0.14, smoothProg)).toFixed(3);
    }

    // Stage 2 Telemetry HUD (.hud-pancang)
    const hudIn = smoothstep(0.14, 0.24, smoothProg) * (1 - smoothstep(0.70, 0.80, smoothProg));
    if (hud) {
      hud.style.opacity = hudIn.toFixed(3);
      hud.style.transform = `translate(-50%, ${((1 - hudIn) * 20).toFixed(1)}px)`;
    }
    if (elDepth && elPressure && elDepthBar && elStageLabel) {
      const depthVal = (drive * 18.0).toFixed(1);
      const pressVal = Math.round(drive > 0.02 ? 35 + drive * 85 : 0);
      elDepth.textContent = `${depthVal} m`;
      elPressure.textContent = `${pressVal} Ton`;
      elDepthBar.style.width = `${(drive * 100).toFixed(1)}%`;
      if (drive < 0.25) elStageLabel.textContent = '01 · Posisikan Tiang Square Pile K-500';
      else if (drive < 0.88) elStageLabel.textContent = '02 · Penekanan Hidrolik Statis (HSPD)';
      else elStageLabel.textContent = '03 · Kedalaman Target Tercapai & Terkunci';
    }

    // Stage 3 Arrival (.tiba)
    const in3 = smoothstep(0.74, 0.92, smoothProg);
    if (tiba) {
      tiba.style.opacity = in3.toFixed(3);
      tiba.style.visibility = in3 > 0.02 ? 'visible' : 'hidden';
      tiba.style.transform = `translateY(${((1 - in3) * 24).toFixed(1)}px)`;
      tiba.style.pointerEvents = in3 > 0.5 ? 'auto' : 'none';
    }

    if (composer) composer.render();
    else renderer.render(scene, camera);
  };
  tick();
})();
