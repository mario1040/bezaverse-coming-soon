import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import * as THREE from "three";

import earthVertex from "./shaders/earth/vertex.glsl";
import earthFragment from "./shaders/earth/fragment.glsl";
import atmosphereVertex from "./shaders/atmosphere/vertex.glsl";
import atmosphereFragment from "./shaders/atmosphere/fragment.glsl";

const initPlanet = (): { scene: THREE.Scene, renderer: THREE.WebGLRenderer } => {
  let canvas = document.querySelector("canvas.planet-3D") as HTMLCanvasElement | null;

  // If the canvas is not present (unexpected), create and append one so renderer always has a valid canvas.
  let createdCanvas = false;
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.className = "planet-3D";
    document.body.appendChild(canvas);
    createdCanvas = true;
  }

  const scene = new THREE.Scene();

  // --- إعدادات الماوس (الجديد هنا) ---
  const mouse = { x: 0, y: 0 };
  const targetRotation = { x: 0, y: 0 };

  const size = {
    width: window.innerWidth,
    height: window.innerHeight,
    pixelRation: window.devicePixelRatio,
  };

  const camera = new THREE.PerspectiveCamera(15, size.width / size.height, 0.1, 10000);
  camera.position.set(0, 2.15, 4.5);
  scene.add(camera);

  // Create renderer with safe fallbacks: if providing the canvas fails, let Three create one.
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas || undefined, antialias: true, alpha: true });
  } catch (err) {
    // Fallback: let Three create its own canvas
    // This can happen in environments where the provided canvas/context is unusable
    // (e.g. disabled WebGL or stale DOM node). Creating a fresh renderer usually fixes it.
    // eslint-disable-next-line no-console
    console.warn("Failed to create renderer with existing canvas, falling back:", err);
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    if (!createdCanvas) {
      // append the renderer.domElement to body so visuals are visible
      renderer.domElement.className = "planet-3D";
      document.body.appendChild(renderer.domElement);
      createdCanvas = true;
    }
  }

  renderer.setSize(size.width, size.height);
  renderer.setPixelRatio(size.pixelRation);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const TL = new THREE.TextureLoader();
  const dayTexture = TL.load("./earth/day.jpg");
  const nightTexture = TL.load("./earth/night.jpg");
  const specularCloudsTexture = TL.load("./earth/specularClouds.jpg");

  dayTexture.colorSpace = nightTexture.colorSpace = THREE.SRGBColorSpace;
  const baseAnisotropy = renderer.capabilities.getMaxAnisotropy();
  dayTexture.anisotropy = specularCloudsTexture.anisotropy = nightTexture.anisotropy = baseAnisotropy;

  const earthGeometry = new THREE.SphereGeometry(2, 64, 64);
  const atmosphereGeometry = new THREE.SphereGeometry(2, 64, 64);

  const atmosphereDayColor = "#4a96e8";
  const atmosphereTwilightColor = "#1950E5";

  const earthMaterial = new THREE.ShaderMaterial({
    vertexShader: earthVertex,
    fragmentShader: earthFragment,
    uniforms: {
      uDayTexture: new THREE.Uniform(dayTexture),
      uNightTexture: new THREE.Uniform(nightTexture),
      uSpecularCloudsTexture: new THREE.Uniform(specularCloudsTexture),
      uSunDirection: new THREE.Uniform(new THREE.Vector3(-1, 0, 0)),
      uAtmosphereDayColor: new THREE.Uniform(new THREE.Color(atmosphereDayColor)),
      uAtmosphereTwilightColor: new THREE.Uniform(new THREE.Color(atmosphereTwilightColor)),
    },
    transparent: true,
  });

  const atmosphereMaterial = new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.BackSide,
    vertexShader: atmosphereVertex,
    fragmentShader: atmosphereFragment,
    uniforms: {
      uOpacity: { value: 1 },
      uSunDirection: new THREE.Uniform(new THREE.Vector3(-1, 0, 0)),
      uAtmosphereDayColor: new THREE.Uniform(new THREE.Color(atmosphereDayColor)),
      uAtmosphereTwilightColor: new THREE.Uniform(new THREE.Color(atmosphereTwilightColor)),
    },
    depthWrite: false,
  });

  const earth = new THREE.Mesh(earthGeometry, earthMaterial);
  const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
  atmosphere.scale.set(1.13, 1.13, 1.13);

  const earthGroup = new THREE.Group().add(earth, atmosphere);
  scene.add(earthGroup);

  let sunSpherical = new THREE.Spherical(1, Math.PI * 0.48, -1.8);
  const sunDirection = new THREE.Vector3().setFromSpherical(sunSpherical);

  earthMaterial.uniforms.uSunDirection.value.copy(sunDirection);
  atmosphereMaterial.uniforms.uSunDirection.value.copy(sunDirection);

  // --- Stars particle system (larger count + animated movement + twinkle) ---
  const starsCount = 3000;
  const starsGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(starsCount * 3);
  const origPositions = new Float32Array(starsCount * 3);
  const dirs = new Float32Array(starsCount * 3); // small perpendicular direction for wobble
  const speeds = new Float32Array(starsCount);
  const seeds = new Float32Array(starsCount);

  for (let i = 0; i < starsCount; i++) {
    const r = 60 + Math.random() * 180;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.sin(phi) * Math.sin(theta);
    const z = r * Math.cos(phi);

    const idx = i * 3;
    positions[idx] = x;
    positions[idx + 1] = y;
    positions[idx + 2] = z;

    origPositions[idx] = x;
    origPositions[idx + 1] = y;
    origPositions[idx + 2] = z;

    // perpendicular direction roughly (-z, 0, x)
    let dx = -z;
    let dy = 0;
    let dz = x;
    const len = Math.hypot(dx, dy, dz) || 1;
    dx /= len; dz /= len;

    dirs[idx] = dx;
    dirs[idx + 1] = dy;
    dirs[idx + 2] = dz;

    speeds[i] = 0.5 + Math.random() * 2.0;
    seeds[i] = Math.random() * Math.PI * 2;
  }

  starsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  // store arrays on geometry for easy access in the animation loop
  (starsGeo as any).userData = { origPositions, dirs, speeds, seeds };

  const starsMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.7, transparent: true, opacity: 0 });
  const stars = new THREE.Points(starsGeo, starsMat);
  stars.renderOrder = 0;
  scene.add(stars);

  // --- الاستماع لحركة الماوس (الجديد هنا) ---
  window.addEventListener("mousemove", (event) => {
    // نحول إحداثيات الماوس لقيم بين -0.5 و 0.5
    mouse.x = (event.clientX / size.width) - 0.5;
    mouse.y = (event.clientY / size.height) - 0.5;
  });

  gsap.registerPlugin(ScrollTrigger);
  gsap.timeline({
    scrollTrigger: {
      trigger: ".hero_main",
      start: () => "top top",
      scrub: 3,
      anticipatePin: 1,
      pin: true,
    },
  })
  .to(".hero_main .content", {
    filter: `blur(40px)`,
    autoAlpha: 0,
    scale: 0.5,
    duration: 2,
    ease: "power1.inOut",
  }, "setting")
  .to(camera.position, {
    y: 0.1,
    z: window.innerWidth > 768 ? 19 : 30,
    x: window.innerWidth > 768 ? 0 : 0.1,
    duration: 2,
    ease: "power1.inOut",
  }, "setting");

  // --- تحديث الأنيميشن Loop (التعديل هنا) ---
  gsap.ticker.add((time) => {
    // الدوران التلقائي للأرض
    earth.rotation.y = time * 0.2;

    // حركة تفاعلية ناعمة (Lerp) للـ EarthGroup
    // الرقم 0.05 هو سرعة التنعيم، و 0.3 هو مدى قوة الحركة
    targetRotation.x += (mouse.y * 0.3 - targetRotation.x) * 0.05;
    targetRotation.y += (mouse.x * 0.3 - targetRotation.y) * 0.05;

    earthGroup.rotation.x = targetRotation.x;
    earthGroup.rotation.y = targetRotation.y;
    // Animate stars: wobble + twinkle
    try {
      const posAttr = starsGeo.getAttribute("position");
      const arr = posAttr.array as Float32Array;
      const { origPositions, dirs, speeds, seeds } = (starsGeo as any).userData;
      const t = time * 0.002;
      for (let i = 0; i < starsCount; i++) {
        const idx = i * 3;
        const speed = speeds[i];
        const seed = seeds[i];
        const offset = Math.sin(t * speed + seed) * (0.8 + Math.cos(t * speed * 0.5 + seed) * 0.4);

        arr[idx] = origPositions[idx] + dirs[idx] * offset;
        arr[idx + 1] = origPositions[idx + 1] + dirs[idx + 1] * offset * 0.6;
        arr[idx + 2] = origPositions[idx + 2] + dirs[idx + 2] * offset;
      }
      posAttr.needsUpdate = true;

      // gentle rotation of the whole star field
      stars.rotation.y += 0.0003;

      // twinkle: modulate per-frame global size slightly
      const twinkle = 0.85 + Math.sin(t * 1.2) * 0.15;
      starsMat.size = 0.6 * twinkle;
    } catch (e) {}

    renderer.render(scene, camera);
  });

  // Theme reaction: watch html.classList for 'dark' (next-themes with attribute="class")
  const applyTheme = (isDark: boolean) => {
    const targetSun = isDark ? new THREE.Vector3(-1.2, 0.25, -0.6) : new THREE.Vector3(0, 0, 1);
    // smooth sun direction change
    gsap.to({}, {
      duration: 1.2,
      onUpdate() {
        sunDirection.lerp(targetSun, 0.08);
        earthMaterial.uniforms.uSunDirection.value.copy(sunDirection);
        atmosphereMaterial.uniforms.uSunDirection.value.copy(sunDirection);
      }
    });

    gsap.to(starsMat, { opacity: isDark ? 1 : 0, duration: 1.2, ease: "power2.out" });
  };

  // initial theme apply
  try {
    const isDarkInit = document.documentElement.classList.contains("dark");
    applyTheme(isDarkInit);
  } catch (e) {}

  // observe class changes on <html>
  const mo = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "attributes" && (m as any).attributeName === "class") {
        const isDark = document.documentElement.classList.contains("dark");
        applyTheme(isDark);
      }
    }
  });
  mo.observe(document.documentElement, { attributes: true });

  gsap.ticker.lagSmoothing(0);

  window.addEventListener("resize", () => {
    size.width = window.innerWidth;
    size.height = window.innerHeight;
    size.pixelRation = window.devicePixelRatio;

    camera.aspect = size.width / size.height;
    camera.updateProjectionMatrix();

    renderer.setSize(size.width, size.height);
    renderer.setPixelRatio(size.pixelRation);
  });

  // cleanup on unload
  window.addEventListener("beforeunload", () => {
    mo.disconnect();
  });

  return { scene, renderer };
};

export default initPlanet;