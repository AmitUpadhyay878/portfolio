"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationIdRef = useRef<number | undefined>(undefined);
  const pulseWaveRef = useRef<{ x: number; y: number; radius: number; alpha: number }[]>([]);
  const ambientTimeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Scene
    const scene = new THREE.Scene();

    // Camera - OrthographicCamera for fullscreen quad
    const aspect = window.innerWidth / window.innerHeight;
    const frustumSize = 1;
    const camera = new THREE.OrthographicCamera(
      -frustumSize * aspect,
      frustumSize * aspect,
      frustumSize,
      -frustumSize,
      0.1,
      100
    );
    camera.position.z = 1;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Load background texture
    const loader = new THREE.TextureLoader();
    loader.load("/background.jpg", (texture) => {
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.generateMipmaps = false;

      // Create fullscreen quad with texture
      const geometry = new THREE.PlaneGeometry(2, 2);
      const material = new THREE.ShaderMaterial({
        uniforms: {
          uTexture: { value: texture },
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uPulseWaves: { value: [] },
          uPulseCount: { value: 0 },
          uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D uTexture;
          uniform float uTime;
          uniform vec2 uMouse;
          uniform vec2 uResolution;
          
          // Pulse wave data passed as arrays (max 10 waves)
          uniform vec3 uPulseWaves[10]; // x, y, radius
          uniform float uPulseWavesAlpha[10];
          uniform int uPulseCount;
          
          varying vec2 vUv;

          // Smooth noise for organic distortion
          float noise(vec2 p) {
            return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
          }

          float fbm(vec2 p) {
            float value = 0.0;
            float amplitude = 0.5;
            for (int i = 0; i < 4; i++) {
              value += amplitude * noise(p);
              p *= 2.0;
              amplitude *= 0.5;
            }
            return value;
          }

          void main() {
            vec2 uv = vUv;
            vec2 center = vec2(0.5);
            float distFromCenter = distance(uv, center);
            
            // Mouse position in UV space (0 to 1)
            vec2 mouseUV = uMouse * 0.5 + 0.5;
            
            // Sample base texture
            vec4 baseColor = texture2D(uTexture, uv);
            
            // Accumulate pulse effects
            vec3 pulseGlow = vec3(0.0);
            float totalDistortion = 0.0;
            
            for (int i = 0; i < 10; i++) {
              if (i >= uPulseCount) break;
              
              vec3 wave = uPulseWaves[i];
              float waveX = wave.x;
              float waveY = wave.y;
              float waveRadius = wave.z;
              float waveAlpha = uPulseWavesAlpha[i];
              
              if (waveAlpha <= 0.0) continue;
              
              vec2 waveCenter = vec2(waveX, waveY);
              float distToWave = distance(uv, waveCenter);
              
              // Expanding ring pulse - sharp edge
              float ringWidth = 0.04;
              float ringEdge = smoothstep(ringWidth, 0.0, abs(distToWave - waveRadius));
              
              // Softer glow behind the ring
              float glowWidth = 0.15;
              float glow = smoothstep(glowWidth, 0.0, abs(distToWave - waveRadius)) * 0.5;
              
              float intensity = (ringEdge + glow) * waveAlpha;
              
              // Brand colors: purple (#7c5cff) to green (#22d3a6)
              vec3 purple = vec3(0.486, 0.361, 1.0);
              vec3 green = vec3(0.133, 0.827, 0.651);
              vec3 waveColor = mix(purple, green, waveCenter.x);
              
              pulseGlow += waveColor * intensity * 1.2;
              
              // UV distortion from wave
              totalDistortion += intensity * 0.03;
            }
            
            // Ambient subtle pulse
            float ambientPulse = sin(uTime * 1.5 + distFromCenter * 8.0) * 0.02 * 0.3;
            totalDistortion += ambientPulse;
            
            // Apply distortion to UV
            vec2 distortedUV = uv;
            vec2 toCenter = uv - center;
            vec2 toMouse = uv - mouseUV;
            distortedUV += toCenter * totalDistortion;
            distortedUV += toMouse * totalDistortion * 0.5;
            
            // Add organic noise distortion
            float n = fbm(distortedUV * 12.0 + uTime * 0.15) * 0.008;
            distortedUV += vec2(n, -n);
            
            // Re-sample texture with distorted UV
            vec4 color = texture2D(uTexture, distortedUV);
            
            // Add pulse glow
            color.rgb += pulseGlow;
            
            // Vignette for depth
            float vignette = 1.0 - distFromCenter * 0.4;
            color.rgb *= vignette;
            
            // Subtle scanline effect
            float scanlines = sin(uv.y * uResolution.y * 0.4 + uTime * 3.0) * 0.015;
            color.rgb += scanlines;
            
            gl_FragColor = color;
          }
        `,
        transparent: true,
        depthWrite: false,
      });

      const quad = new THREE.Mesh(geometry, material);
      scene.add(quad);

      // Store references for animation
      (window as any).__heroQuad = quad;
      (window as any).__heroMaterial = material;
    });

    // Mouse move handler - create expanding pulse wave
    const onMouseMove = (event: MouseEvent) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
      
      // Add new pulse wave at mouse position
      const waves = pulseWaveRef.current;
      waves.push({
        x: mouseRef.current.x * 0.5 + 0.5,
        y: mouseRef.current.y * 0.5 + 0.5,
        radius: 0.0,
        alpha: 1.0,
      });
      
      // Keep max 10 waves
      if (waves.length > 10) {
        waves.shift();
      }
    };

    window.addEventListener("mousemove", onMouseMove);

    // Resize handler
    const onResize = () => {
      const aspect = window.innerWidth / window.innerHeight;
      const frustumSize = 1;
      camera.left = -frustumSize * aspect;
      camera.right = frustumSize * aspect;
      camera.top = frustumSize;
      camera.bottom = -frustumSize;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      
      const quad = (window as any).__heroQuad;
      if (quad && quad.material) {
        (quad.material as THREE.ShaderMaterial).uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
      }
    };

    window.addEventListener("resize", onResize);

    // Animation loop
    const startTime = performance.now();
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);

      const elapsed = (performance.now() - startTime) * 0.001;
      ambientTimeRef.current = elapsed;
      
      const quad = (window as any).__heroQuad;
      const material = (window as any).__heroMaterial;
      
      if (quad && material) {
        // Update pulse waves
        const waves = pulseWaveRef.current;
        const waveData: number[] = [];
        const waveAlphas: number[] = [];
        
        for (let i = 0; i < waves.length; i++) {
          const wave = waves[i];
          // Expand radius
          wave.radius += 0.008;
          // Fade alpha
          wave.alpha *= 0.985;
          
          // Only keep waves that are still visible
          if (wave.alpha > 0.01 && wave.radius < 2.0) {
            waveData.push(wave.x, wave.y, wave.radius);
            waveAlphas.push(wave.alpha);
          }
        }
        
        // Remove dead waves
        for (let i = waves.length - 1; i >= 0; i--) {
          if (waves[i].alpha <= 0.01 || waves[i].radius >= 2.0) {
            waves.splice(i, 1);
          }
        }
        
        // Pad arrays to fixed size (10)
        while (waveData.length < 30) waveData.push(0, 0, 0);
        while (waveAlphas.length < 10) waveAlphas.push(0);
        
        // Update uniforms
        material.uniforms.uTime.value = elapsed;
        material.uniforms.uMouse.value.set(mouseRef.current.x, mouseRef.current.y);
        
        // Update pulse wave arrays
        const pulseWavesUniform = material.uniforms.uPulseWaves.value;
        const pulseAlphasUniform = material.uniforms.uPulseWavesAlpha.value;
        
        for (let i = 0; i < 10; i++) {
          if (pulseWavesUniform[i]) {
            pulseWavesUniform[i].x = waveData[i * 3] || 0;
            pulseWavesUniform[i].y = waveData[i * 3 + 1] || 0;
            pulseWavesUniform[i].z = waveData[i * 3 + 2] || 0;
          }
          if (pulseAlphasUniform[i] !== undefined) {
            pulseAlphasUniform[i] = waveAlphas[i] || 0;
          }
        }
        material.uniforms.uPulseCount.value = Math.min(waves.length, 10);
        material.uniforms.uPulseWaves.needsUpdate = true;
        material.uniforms.uPulseWavesAlpha.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      
      // Cleanup Three.js objects
      const quad = (window as any).__heroQuad;
      if (quad) {
        scene.remove(quad);
        if (quad.geometry) quad.geometry.dispose();
        if (quad.material) {
          const mat = quad.material as THREE.ShaderMaterial;
          if (mat.uniforms.uTexture.value) mat.uniforms.uTexture.value.dispose();
          mat.dispose();
        }
      }
      renderer.dispose();
      delete (window as any).__heroQuad;
      delete (window as any).__heroMaterial;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-canvas"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}