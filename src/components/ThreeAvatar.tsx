import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// Real-time normal map generator from an image
const createNormalMapTexture = (img: HTMLImageElement, strength: number = 2.0): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth || img.width;
  canvas.height = img.naturalHeight || img.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.drawImage(img, 0, 0);
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;
  const width = canvas.width;
  const height = canvas.height;

  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = width;
  normalCanvas.height = height;
  const normalCtx = normalCanvas.getContext('2d');
  if (!normalCtx) return new THREE.CanvasTexture(canvas);

  const normalData = normalCtx.createImageData(width, height);
  const dst = normalData.data;

  // Helper to get relative brightness
  const getBrightness = (x: number, y: number): number => {
    const cx = Math.max(0, Math.min(width - 1, x));
    const cy = Math.max(0, Math.min(height - 1, y));
    const idx = (cy * width + cx) * 4;
    
    // If the pixel is fully transparent, treat its height as zero
    if (data[idx + 3] < 10) return 0;
    
    // Standard RGB to Luminance
    return (data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114) / 255.0;
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;

      // Sobel operator kernels
      const tl = getBrightness(x - 1, y - 1);
      const t  = getBrightness(x,     y - 1);
      const tr = getBrightness(x + 1, y - 1);
      const l  = getBrightness(x - 1, y);
      const r  = getBrightness(x + 1, y);
      const bl = getBrightness(x - 1, y + 1);
      const b  = getBrightness(x,     y + 1);
      const br = getBrightness(x + 1, y + 1);

      // Compute X and Y gradients
      const dx = (tr + 2.0 * r + br) - (tl + 2.0 * l + bl);
      const dy = (bl + 2.0 * b + br) - (tl + 2.0 * t + tr);

      // Vector elements
      const nx = -dx * strength;
      const ny = -dy * strength;
      const nz = 1.0;

      // Normalize
      const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
      const normX = nx / len;
      const normY = ny / len;
      const normZ = nz / len;

      // Map normal [-1.0, 1.0] to pixel value [0, 255]
      dst[idx]     = Math.floor((normX + 1.0) * 0.5 * 255);
      dst[idx + 1] = Math.floor((normY + 1.0) * 0.5 * 255);
      dst[idx + 2] = Math.floor((normZ + 1.0) * 0.5 * 255);
      dst[idx + 3] = data[idx + 3]; // Preserve original transparency
    }
  }

  normalCtx.putImageData(normalData, 0, 0);
  const texture = new THREE.CanvasTexture(normalCanvas);
  texture.colorSpace = THREE.NoColorSpace; // Normal maps shouldn't be gamma-corrected
  return texture;
};

// Generates a simple circular dot texture on the fly for particles
const createDotTexture = (): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.8)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 16, 16);
  }
  return new THREE.CanvasTexture(canvas);
};

export const ThreeAvatar: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);

  // Check WebGL availability
  useEffect(() => {
    try {
      const testCanvas = document.createElement('canvas');
      const gl = !!(window.WebGLRenderingContext && (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl')));
      setHasWebGL(gl);
    } catch (e) {
      setHasWebGL(false);
    }
  }, []);

  useEffect(() => {
    if (!hasWebGL || !canvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    // 1. Setup Scene, Camera, and WebGLRenderer
    const scene = new THREE.Scene();
    
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;
    
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 5.5;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 2. Load Avatar Texture & Generate Normal Map
    const textureLoader = new THREE.TextureLoader();
    let mesh: THREE.Mesh | null = null;
    let normalMap: THREE.CanvasTexture | null = null;

    textureLoader.load('/avatar.png', (avatarTex) => {
      avatarTex.colorSpace = THREE.SRGBColorSpace;
      
      // Generate normal map from the image
      normalMap = createNormalMapTexture(avatarTex.image, 1.8);

      // Create geometry (square ratio matching the image aspect)
      // 64x64 segments so we can deform vertices to create physical curvature
      const size = 3.2;
      const geometry = new THREE.PlaneGeometry(size, size, 64, 64);
      
      // Bulge vertices radially in the center to make it physically 3D
      const pos = geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const dist = Math.sqrt(x * x + y * y);
        const maxDist = size / 2 * 1.3;
        
        // Cozy cosine curve dome
        const factor = Math.max(0, Math.cos((Math.min(dist, maxDist) / maxDist) * Math.PI * 0.5));
        pos.setZ(i, factor * 0.45); // Extrude Z by up to 0.45 units
      }
      geometry.computeVertexNormals();

      // Create material combining diffuse texture and dynamic normal map
      const material = new THREE.MeshStandardMaterial({
        map: avatarTex,
        normalMap: normalMap,
        normalScale: new THREE.Vector2(1.2, 1.2),
        roughness: 0.35,
        metalness: 0.1,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false, // Prevents translucent pixels from clipping background items
      });

      mesh = new THREE.Mesh(geometry, material);
      mesh.position.y = 0.1;
      scene.add(mesh);
      setIsLoaded(true);
    });

    // 3. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    // Cyan highlight on the left
    const cyanLight = new THREE.PointLight(0x06b6d4, 6, 15);
    cyanLight.position.set(-2.5, 1.5, 1.5);
    scene.add(cyanLight);

    // Purple highlight on the right
    const purpleLight = new THREE.PointLight(0xa855f7, 6, 15);
    purpleLight.position.set(2.5, -1.5, 1.5);
    scene.add(purpleLight);

    // White cursor-following light
    const cursorLight = new THREE.PointLight(0xffffff, 5, 8);
    cursorLight.position.set(0, 0, 2);
    scene.add(cursorLight);

    // 4. Holographic Platform Ring
    const ringGeo = new THREE.RingGeometry(1.2, 1.25, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -1.6;
    scene.add(ring);

    // Outer faint pulse ring
    const ringOuterGeo = new THREE.RingGeometry(1.4, 1.42, 64);
    const ringOuterMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
    });
    const ringOuter = new THREE.Mesh(ringOuterGeo, ringOuterMat);
    ringOuter.rotation.x = Math.PI / 2;
    ringOuter.position.y = -1.6;
    scene.add(ringOuter);

    // 5. 3D Particle Starfield
    const particleCount = 70;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const cCyan = new THREE.Color(0x06b6d4);
    const cPurple = new THREE.Color(0xa855f7);
    const cWhite = new THREE.Color(0xffffff);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 6;     // X
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5; // Y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1.5; // Z (mostly behind the avatar)

      velocities[i * 3] = (Math.random() - 0.5) * 0.003;     // vx
      velocities[i * 3 + 1] = (Math.random() * 0.005) + 0.002; // vy (upward float)
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002; // vz

      const rand = Math.random();
      let color = cWhite;
      if (rand < 0.4) color = cCyan;
      else if (rand < 0.8) color = cPurple;

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.1,
      map: createDotTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 6. Interactive Mouse Tracking Setup
    const mouse = { x: 0, y: 0 };
    const targetMouse = { x: 0, y: 0 };

    const onMouseMove = (event: MouseEvent) => {
      targetMouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        targetMouse.x = (event.touches[0].clientX / window.innerWidth) * 2 - 1;
        targetMouse.y = -(event.touches[0].clientY / window.innerHeight) * 2 + 1;
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    // 7. Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Smooth mouse coordinate interpolation (lerp)
      mouse.x += (targetMouse.x - mouse.x) * 0.08;
      mouse.y += (targetMouse.y - mouse.y) * 0.08;

      // Animate Mesh (if loaded)
      if (mesh) {
        // Tilt mesh in response to cursor coordinates
        mesh.rotation.y = mouse.x * 0.28;
        mesh.rotation.x = -mouse.y * 0.22;
        
        // Gentle floating breathing pattern
        mesh.position.y = 0.05 + Math.sin(time * 1.5) * 0.08;
        // Subtle side to side shifting based on cursor
        mesh.position.x = mouse.x * 0.15;
      }

      // Projector rings animation
      ring.rotation.z = time * 0.2;
      const ringScale = 1.0 + Math.sin(time * 2.5) * 0.04;
      ring.scale.set(ringScale, ringScale, 1);

      ringOuter.rotation.z = -time * 0.1;
      const ringOuterScale = 1.0 - Math.sin(time * 1.5) * 0.06;
      ringOuter.scale.set(ringOuterScale, ringOuterScale, 1);

      // Spot light cursor tracking
      cursorLight.position.x = mouse.x * 3.5;
      cursorLight.position.y = mouse.y * 3.5;

      // Drift particle coordinates
      const posArr = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        // Float up
        posArr[i * 3 + 1] += velocities[i * 3 + 1];
        // Drift in x with mouse bias
        posArr[i * 3] += velocities[i * 3] + mouse.x * 0.0015;
        // Drift in z
        posArr[i * 3 + 2] += velocities[i * 3 + 2];

        // Boundaries reset
        if (posArr[i * 3 + 1] > 2.5) {
          posArr[i * 3 + 1] = -2.5;
          posArr[i * 3] = (Math.random() - 0.5) * 6;
        }
        if (posArr[i * 3] > 3) posArr[i * 3] = -3;
        if (posArr[i * 3] < -3) posArr[i * 3] = 3;
      }
      particleGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // 8. Handle Resize
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    // 9. Component Clean Up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      resizeObserver.disconnect();
      
      // Clean up ThreeJS objects to avoid memory leaks
      scene.clear();
      renderer.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ringOuterGeo.dispose();
      ringOuterMat.dispose();
      
      if (mesh) {
        mesh.geometry.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else {
          mesh.material.dispose();
        }
      }
      if (normalMap) {
        normalMap.dispose();
      }
    };
  }, [hasWebGL]);

  // Fallback to static PNG if WebGL is unavailable
  if (!hasWebGL) {
    return (
      <img
        src="/avatar.png"
        alt="Atharva More 3D Avatar"
        style={{
          filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.2)) drop-shadow(0 0 40px rgba(168, 85, 247, 0.15))'
        }}
        className="w-full h-auto object-contain pointer-events-none relative z-10 hover:scale-105 transition-transform duration-500"
      />
    );
  }

  return (
    <div ref={containerRef} className="relative w-full aspect-square flex items-center justify-center">
      {/* Glow aura behind the 3D canvas */}
      <div className="absolute w-[80%] h-[80%] rounded-full bg-purple-500/10 blur-[50px] pointer-events-none animate-pulse duration-[4000ms]" />
      
      {/* Canvas for ThreeJS */}
      <canvas
        ref={canvasRef}
        className={`w-full h-full cursor-grab active:cursor-grabbing transition-opacity duration-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Shimmer loading placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[70%] h-[70%] rounded-full bg-neutral-900 border border-white/5 animate-pulse flex items-center justify-center overflow-hidden">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
          </div>
        </div>
      )}
    </div>
  );
};
