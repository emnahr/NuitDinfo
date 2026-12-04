import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { motion } from 'motion/react';
import { Volume2, VolumeX, ArrowRight } from 'lucide-react';

interface TimePortalProps {
  onEnter: () => void;
  isMuted: boolean;
  onToggleAudio: () => void;
}

const _targetCam = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createGlowSpriteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(255, 224, 150, 0.75)');
    grad.addColorStop(1, 'rgba(255, 224, 150, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function TimePortal({ onEnter, isMuted, onToggleAudio }: TimePortalProps) {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const warpBoostRef = useRef(0);
  const [isWarping, setIsWarping] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);

  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth || window.innerWidth, mount.clientHeight || window.innerHeight);
    renderer.setClearColor(0x050608, 1);

    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050608);
    scene.fog = new THREE.FogExp2(0x050608, 0.032);

    const camera = new THREE.PerspectiveCamera(
      48,
      (mount.clientWidth || window.innerWidth) / (mount.clientHeight || window.innerHeight),
      0.1,
      120
    );
    camera.position.set(0, 0.1, 9.0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const keyLight = new THREE.DirectionalLight(0xffe2b0, 3.0);
    keyLight.position.set(5, 6, 8);
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1c1917, 1.1);
    scene.add(hemiLight);

    const rimLight = new THREE.PointLight(0xf59e0b, 6.0, 26);
    rimLight.position.set(-4, -2, 4);
    scene.add(rimLight);

    const portalGroup = new THREE.Group();
    scene.add(portalGroup);

    const brushedBrassMat = new THREE.MeshStandardMaterial({
      color: 0xe6be72,
      metalness: 0.88,
      roughness: 0.2,
      emissive: 0x5c3a0a,
      emissiveIntensity: 0.45,
    });
    const darkTitaniumMat = new THREE.MeshStandardMaterial({
      color: 0x384152,
      metalness: 0.85,
      roughness: 0.3,
      emissive: 0x121b2d,
      emissiveIntensity: 0.4,
    });
    const cobaltAccentMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      metalness: 0.55,
      roughness: 0.16,
      emissive: 0x2563eb,
      emissiveIntensity: 1.25,
    });

    const outerRingGeo = new THREE.TorusGeometry(3.45, 0.085, 22, 108);
    const outerRing = new THREE.Mesh(outerRingGeo, darkTitaniumMat);
    portalGroup.add(outerRing);

    const midRingGeo = new THREE.TorusGeometry(2.92, 0.055, 20, 100);
    const midRing = new THREE.Mesh(midRingGeo, brushedBrassMat);
    midRing.rotation.x = 0.26;
    portalGroup.add(midRing);

    const innerRingGeo = new THREE.TorusGeometry(2.34, 0.042, 18, 92);
    const innerRing = new THREE.Mesh(innerRingGeo, cobaltAccentMat);
    innerRing.rotation.y = 0.32;
    portalGroup.add(innerRing);

    // 24 radial chronometer notches around outer ring via InstancedMesh
    const notchGeo = new THREE.BoxGeometry(0.06, 0.28, 0.12);
    const notches = new THREE.InstancedMesh(notchGeo, brushedBrassMat, 24);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * 3.45, Math.sin(angle) * 3.45, 0);
      dummy.rotation.set(0, 0, angle + Math.PI / 2);
      dummy.updateMatrix();
      notches.setMatrixAt(i, dummy.matrix);
    }
    notches.computeBoundingSphere();
    portalGroup.add(notches);

    // Custom GLSL Shader Portal Vortex Core (luminous event horizon)
    const vortexGeo = new THREE.CircleGeometry(3.15, 72);
    const vortexMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 1.2 },
        uWarp: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uWarp;
        varying vec2 vUv;

        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float angle = atan(p.y, p.x);

          float swirl = sin(r * 16.0 - uTime * (2.2 + uWarp * 6.0) + angle * 4.0);
          float ripple = cos(r * 24.0 - uTime * 3.1 - angle * 3.0);
          float bands = smoothstep(-0.2, 0.9, 0.5 + 0.35 * swirl + 0.25 * ripple);

          float rimGlow = exp(-pow((r - 0.72) * 5.2, 2.0));
          float innerHalo = exp(-pow((r - 0.34) * 3.5, 2.0)) * 0.55;
          float outerFade = smoothstep(1.0, 0.45, r);

          vec3 amber = vec3(1.0, 0.72, 0.28);
          vec3 cobalt = vec3(0.28, 0.62, 1.0);

          vec3 col = mix(cobalt * 0.75, amber * 1.15, rimGlow + bands * 0.35);
          col += amber * (innerHalo + uWarp * 0.9);

          float alpha = (rimGlow * 0.82 + bands * 0.32 * outerFade + innerHalo * 0.6) * outerFade;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
        }
      `,
    });
    const vortexMesh = new THREE.Mesh(vortexGeo, vortexMat);
    vortexMesh.position.z = -0.15;
    portalGroup.add(vortexMesh);

    // Floating dust & temporal starlight tunnel with glow sprite texture
    const spriteTex = createGlowSpriteTexture();
    const particleCount = 460;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const goldColor = new THREE.Color(0xfcd34d);
    const iceColor = new THREE.Color(0x7dd3fc);

    for (let i = 0; i < particleCount; i++) {
      const radius = 1.6 + Math.random() * 8.5;
      const theta = Math.random() * Math.PI * 2;
      const z = (Math.random() - 0.5) * 24;
      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = Math.sin(theta) * radius;
      positions[i * 3 + 2] = z;

      const mixColor = i % 2 === 0 ? goldColor : iceColor;
      colors[i * 3] = mixColor.r;
      colors[i * 3 + 1] = mixColor.g;
      colors[i * 3 + 2] = mixColor.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.16,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particleField = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleField);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    const startMs = performance.now();
    let lastMs = startMs;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const nowMs = performance.now();
      const delta = Math.min((nowMs - lastMs) / 1000, 0.08);
      const elapsed = (nowMs - startMs) / 1000;
      lastMs = nowMs;

      const warp = warpBoostRef.current;

      if (!prefersReducedMotion) {
        vortexMat.uniforms.uTime.value = elapsed + 1.2;
        vortexMat.uniforms.uWarp.value = warp;

        outerRing.rotation.z += delta * (0.14 + warp * 1.4);
        midRing.rotation.y += delta * (0.28 + warp * 2.2);
        midRing.rotation.x = 0.26 + Math.sin(elapsed * 0.45) * 0.15;
        innerRing.rotation.x -= delta * (0.38 + warp * 2.8);
        innerRing.rotation.z += delta * 0.22;

        const posAttr = particlesGeo.getAttribute('position') as THREE.BufferAttribute;
        const speed = 0.85 + warp * 15.0;
        for (let i = 0; i < particleCount; i++) {
          let z = posAttr.getZ(i) + delta * speed;
          if (z > 10) z = -14;
          posAttr.setZ(i, z);
        }
        posAttr.needsUpdate = true;

        _targetCam.set(
          pointerRef.current.x * 0.55,
          0.1 + pointerRef.current.y * 0.35,
          9.0 - warp * 6.5
        );
        camera.position.lerp(_targetCam, 1 - Math.exp(-3.5 * delta));
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    const handleResize = () => {
      if (!mount || disposed) return;
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFallback(true);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      outerRingGeo.dispose();
      midRingGeo.dispose();
      innerRingGeo.dispose();
      notchGeo.dispose();
      vortexGeo.dispose();
      particlesGeo.dispose();

      brushedBrassMat.dispose();
      darkTitaniumMat.dispose();
      cobaltAccentMat.dispose();
      vortexMat.dispose();
      particlesMat.dispose();
      spriteTex.dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  const handleEnterClick = () => {
    if (isWarping) return;
    setIsWarping(true);
    warpBoostRef.current = 1;
    window.setTimeout(() => {
      onEnter();
    }, 620);
  };

  return (
    <section
      aria-label="Time Portal Entrance"
      data-testid="time-portal-screen"
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#050608] text-stone-100"
    >
      <div
        ref={canvasMountRef}
        data-testid="time-portal-canvas"
        className="absolute inset-0 h-full w-full"
      />

      {webglFallback && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.25),#050608_70%)]"
        >
          <div className="h-96 w-96 rounded-full border border-amber-400/40 shadow-[0_0_120px_rgba(245,158,11,0.25)]" />
        </div>
      )}

      {/* Subtle edge-only vignette preserving luminous center vortex */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_36%,rgba(5,6,8,0.82)_100%)]"
      />

      <header className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12">
        <div className="font-mono-archival text-xs tracking-[0.22em] text-stone-400 uppercase">
          Digital Cultural Exhibition · 2006 — 2046
        </div>
        <button
          type="button"
          onClick={onToggleAudio}
          aria-label={isMuted ? 'Enable exhibition soundscape' : 'Mute exhibition soundscape'}
          className="flex items-center gap-2 border border-white/15 bg-[#0a0c12]/90 px-4 py-2 text-xs font-medium tracking-wider text-stone-200 transition-colors hover:border-amber-400/50 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 whitespace-nowrap shrink-0"
        >
          {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-amber-400" />}
          <span>{isMuted ? 'Sound Off' : 'Sound On'}</span>
        </button>
      </header>

      <motion.div
        animate={isWarping ? { scale: 1.09, opacity: 0, filter: 'blur(8px)' } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center"
      >
        <p className="font-mono-archival mb-5 text-xs tracking-[0.34em] text-amber-300/95 uppercase">
          Chronological Archive · Forty Years in Motion
        </p>

        <h1 className="font-display headline-balance text-6xl font-semibold tracking-[0.1em] text-white sm:text-7xl md:text-8xl lg:text-[7.25rem] leading-[0.94] drop-shadow-[0_4px_32px_rgba(0,0,0,0.85)]">
          TIME TRAVEL
        </h1>

        <p className="font-display mt-5 text-xl italic tracking-wide text-stone-200 sm:text-2xl md:text-3xl drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
          “Every moment leaves a trace.”
        </p>

        <button
          type="button"
          onClick={handleEnterClick}
          data-testid="enter-experience-btn"
          className="group mt-10 inline-flex items-center gap-3 border border-amber-300/70 bg-[#0d1018]/92 px-8 py-4 text-xs font-semibold tracking-[0.24em] text-amber-100 uppercase transition-all duration-200 hover:border-amber-300 hover:bg-amber-400 hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 whitespace-nowrap shrink-0"
        >
          <span>ENTER THE EXPERIENCE</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </motion.div>

      <footer className="relative z-10 flex items-center justify-between px-6 py-6 text-xs text-stone-400 md:px-12">
        <span className="font-mono-archival tracking-widest">ORIGIN: 2006</span>
        <span className="hidden sm:inline font-sans-ui text-stone-400">
          Scroll-driven continuous exhibition · Six historical & speculative eras
        </span>
        <span className="font-mono-archival tracking-widest">HORIZON: 2046</span>
      </footer>
    </section>
  );
}
