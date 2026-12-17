import React, { useEffect, useRef, useState } from 'react';
import { useCursor } from '../../context/CursorContext';

interface HeroWaterRippleProps {
  enabled?: boolean;
  containerRef: React.RefObject<HTMLElement | null>;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform sampler2D u_bgTex;
  uniform sampler2D u_heightTex;
  uniform vec2 u_texel;
  uniform float u_refraction;

  varying vec2 v_uv;

  void main() {
    // Sample neighboring heights (stored as height * 0.5 + 0.5 in R channel)
    float hL = texture2D(u_heightTex, v_uv - vec2(u_texel.x, 0.0)).r - 0.5;
    float hR = texture2D(u_heightTex, v_uv + vec2(u_texel.x, 0.0)).r - 0.5;
    float hD = texture2D(u_heightTex, v_uv - vec2(0.0, u_texel.y)).r - 0.5;
    float hU = texture2D(u_heightTex, v_uv + vec2(0.0, u_texel.y)).r - 0.5;

    // Surface slope / normal perturbation
    vec2 slope = vec2(hL - hR, hD - hU) * 2.0;

    // Refract background texture UV coordinates
    vec2 refractedUv = clamp(v_uv + slope * u_refraction, 0.002, 0.998);
    vec4 bg = texture2D(u_bgTex, refractedUv);

    // Subtle specular crest highlight & oxblood trough shading
    vec3 normal = normalize(vec3(slope.x * 3.2, slope.y * 3.2, 1.0));
    vec3 lightDir = normalize(vec3(0.45, 0.65, 1.0));
    float spec = pow(max(dot(normal, lightDir), 0.0), 28.0);
    float crest = clamp(length(slope) * 2.4, 0.0, 1.0);

    vec3 wineHighlight = vec3(0.769, 0.357, 0.431); // #C45B6E
    vec3 ivoryGlint = vec3(0.961, 0.937, 0.902);    // #F5EFE6

    vec3 color = bg.rgb;
    color += wineHighlight * crest * 0.16;
    color += ivoryGlint * spec * 0.14 * crest;

    gl_FragColor = vec4(color, 1.0);
  }
`;

function createBackgroundTextureCanvas(width: number, height: number): HTMLCanvasElement {
  const off = document.createElement('canvas');
  off.width = width;
  off.height = height;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  // Base deep obsidian
  ctx.fillStyle = '#080607';
  ctx.fillRect(0, 0, width, height);

  // Rich oxblood & burgundy ambient pools for visible liquid refraction
  const grad1 = ctx.createRadialGradient(
    width * 0.76,
    height * 0.28,
    width * 0.02,
    width * 0.76,
    height * 0.28,
    width * 0.56,
  );
  grad1.addColorStop(0, 'rgba(130, 28, 48, 0.52)');
  grad1.addColorStop(0.42, 'rgba(61, 12, 22, 0.36)');
  grad1.addColorStop(1, 'rgba(8, 6, 7, 0)');
  ctx.fillStyle = grad1;
  ctx.fillRect(0, 0, width, height);

  const grad2 = ctx.createRadialGradient(
    width * 0.22,
    height * 0.78,
    width * 0.02,
    width * 0.22,
    height * 0.78,
    width * 0.5,
  );
  grad2.addColorStop(0, 'rgba(158, 42, 63, 0.34)');
  grad2.addColorStop(0.48, 'rgba(61, 12, 22, 0.22)');
  grad2.addColorStop(1, 'rgba(8, 6, 7, 0)');
  ctx.fillStyle = grad2;
  ctx.fillRect(0, 0, width, height);

  // Diagonal soft maroon light ribbon
  const ribbon = ctx.createLinearGradient(0, height * 0.15, width, height * 0.85);
  ribbon.addColorStop(0, 'rgba(8, 6, 7, 0)');
  ribbon.addColorStop(0.48, 'rgba(106, 22, 39, 0.14)');
  ribbon.addColorStop(0.55, 'rgba(196, 91, 110, 0.08)');
  ribbon.addColorStop(1, 'rgba(8, 6, 7, 0)');
  ctx.fillStyle = ribbon;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid lines & fine nodes so refraction distortion is unmistakable
  const gridSize = 48;
  ctx.strokeStyle = 'rgba(158, 42, 63, 0.12)';
  ctx.lineWidth = 1;

  for (let x = 0; x <= width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
    ctx.stroke();
  }

  // Subtle diagonal editorial hairline & concentric studio rings
  ctx.strokeStyle = 'rgba(196, 91, 110, 0.11)';
  ctx.beginPath();
  ctx.arc(width * 0.74, height * 0.48, Math.min(width, height) * 0.26, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(245, 239, 230, 0.05)';
  ctx.beginPath();
  ctx.arc(width * 0.74, height * 0.48, Math.min(width, height) * 0.38, 0, Math.PI * 2);
  ctx.stroke();

  return off;
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export const HeroWaterRipple: React.FC<HeroWaterRippleProps> = ({
  enabled = true,
  containerRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { prefersReducedMotion } = useCursor();
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const isActive = enabled && !prefersReducedMotion && !webglUnavailable;

  useEffect(() => {
    if (!isActive) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setWebglUnavailable(true);
      return;
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    // Fullscreen quad
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const aPos = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uBgTex = gl.getUniformLocation(program, 'u_bgTex');
    const uHeightTex = gl.getUniformLocation(program, 'u_heightTex');
    const uTexel = gl.getUniformLocation(program, 'u_texel');
    const uRefraction = gl.getUniformLocation(program, 'u_refraction');

    // Background texture
    const bgTex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, bgTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    // Height-map texture (LINEAR filtered RGBA for universal mobile + desktop support)
    const heightTex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, heightTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    gl.uniform1i(uBgTex, 0);
    gl.uniform1i(uHeightTex, 1);

    // 2D wave height-map grid (~192 wide, proportional height)
    let simW = 192;
    let simH = 128;
    let prev = new Float32Array(simW * simH);
    let curr = new Float32Array(simW * simH);
    let next = new Float32Array(simW * simH);
    let pixels = new Uint8Array(simW * simH * 4);

    const syncDimensions = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);

      // Rebuild procedural editorial background texture at crisp size
      const bgCanvas = createBackgroundTextureCanvas(
        Math.min(1440, Math.max(640, w)),
        Math.min(1080, Math.max(480, h)),
      );
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, bgTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bgCanvas);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);

      // Aspect-matched simulation grid
      simW = w < 640 ? 128 : 192;
      simH = Math.max(96, Math.round((simW * h) / w));
      prev = new Float32Array(simW * simH);
      curr = new Float32Array(simW * simH);
      next = new Float32Array(simW * simH);
      pixels = new Uint8Array(simW * simH * 4);

      for (let i = 0; i < simW * simH; i++) {
        const idx = i * 4;
        pixels[idx] = 128;
        pixels[idx + 1] = 128;
        pixels[idx + 2] = 128;
        pixels[idx + 3] = 255;
      }

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, heightTex);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        simW,
        simH,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        pixels,
      );

      gl.uniform2f(uTexel, 1 / simW, 1 / simH);
      gl.uniform1f(uRefraction, w < 640 ? 0.095 : 0.078);
    };

    const drawFrame = () => {
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    syncDimensions();
    drawFrame();

    let rafId: number | null = null;
    let isHeroVisible = true;
    let isCalm = true;

    const dropAtNormalized = (nx: number, ny: number, radiusPx: number, strength: number) => {
      const cx = Math.floor(nx * simW);
      // WebGL UV y=0 is bottom
      const cy = Math.floor((1 - ny) * simH);
      const r = Math.max(2, Math.round(radiusPx));
      const rSq = r * r;

      const minX = Math.max(1, cx - r);
      const maxX = Math.min(simW - 2, cx + r);
      const minY = Math.max(1, cy - r);
      const maxY = Math.min(simH - 2, cy + r);

      for (let y = minY; y <= maxY; y++) {
        const dy = y - cy;
        for (let x = minX; x <= maxX; x++) {
          const dx = x - cx;
          const distSq = dx * dx + dy * dy;
          if (distSq < rSq) {
            const falloff = Math.cos((Math.sqrt(distSq) / r) * (Math.PI * 0.5));
            const i = y * simW + x;
            curr[i] = Math.max(-1, Math.min(1, curr[i] - strength * falloff));
          }
        }
      }

      isCalm = false;
      startLoop();
    };

    const stepSimulation = () => {
      const damping = 0.982;
      let maxEnergy = 0;

      for (let y = 1; y < simH - 1; y++) {
        const row = y * simW;
        for (let x = 1; x < simW - 1; x++) {
          const i = row + x;
          const wave =
            (curr[i - 1] + curr[i + 1] + curr[i - simW] + curr[i + simW]) * 0.5 - prev[i];
          const damped = wave * damping;
          next[i] = damped;

          const absVal = damped < 0 ? -damped : damped;
          if (absVal > maxEnergy) maxEnergy = absVal;

          const encoded = Math.max(0, Math.min(255, Math.round((damped * 0.5 + 0.5) * 255)));
          const pIdx = i * 4;
          pixels[pIdx] = encoded;
        }
      }

      // Rotate buffers: prev <- curr <- next <- prev
      const temp = prev;
      prev = curr;
      curr = next;
      next = temp;

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, heightTex);
      gl.texSubImage2D(
        gl.TEXTURE_2D,
        0,
        0,
        0,
        simW,
        simH,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        pixels,
      );

      drawFrame();

      if (maxEnergy < 0.0008) {
        // Settle cleanly to calm water and pause animation loop
        prev.fill(0);
        curr.fill(0);
        next.fill(0);
        for (let i = 0; i < simW * simH; i++) {
          pixels[i * 4] = 128;
        }
        gl.texSubImage2D(
          gl.TEXTURE_2D,
          0,
          0,
          0,
          simW,
          simH,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          pixels,
        );
        drawFrame();
        isCalm = true;
        rafId = null;
        return;
      }

      if (isHeroVisible) {
        rafId = window.requestAnimationFrame(stepSimulation);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null && isHeroVisible && !isCalm) {
        rafId = window.requestAnimationFrame(stepSimulation);
      }
    };

    // Pause simulation when hero scrolls offscreen
    const observer = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0]?.isIntersecting ?? true;
        if (isHeroVisible && !isCalm) {
          startLoop();
        }
      },
      { threshold: 0.02 },
    );
    observer.observe(container);

    let lastNx: number | null = null;
    let lastNy: number | null = null;

    const getRelativeCoords = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      ) {
        return null;
      }
      return {
        nx: (clientX - rect.left) / rect.width,
        ny: (clientY - rect.top) / rect.height,
      };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const coords = getRelativeCoords(e.clientX, e.clientY);
      if (!coords) {
        lastNx = null;
        lastNy = null;
        return;
      }

      if (lastNx !== null && lastNy !== null) {
        const dx = coords.nx - lastNx;
        const dy = coords.ny - lastNy;
        const dist = Math.hypot(dx, dy);
        if (dist < 0.004) return;

        const steps = Math.min(5, Math.max(1, Math.ceil(dist / 0.025)));
        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          dropAtNormalized(lastNx + dx * t, lastNy + dy * t, 3.5, 0.24);
        }
      } else {
        dropAtNormalized(coords.nx, coords.ny, 3.5, 0.24);
      }

      lastNx = coords.nx;
      lastNy = coords.ny;
    };

    const handlePointerDown = (e: PointerEvent) => {
      const coords = getRelativeCoords(e.clientX, e.clientY);
      if (!coords) return;
      dropAtNormalized(coords.nx, coords.ny, 6.5, 0.72);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const coords = getRelativeCoords(touch.clientX, touch.clientY);
      if (!coords) return;
      dropAtNormalized(coords.nx, coords.ny, 4.2, 0.34);
    };

    const handleResize = () => {
      syncDimensions();
      drawFrame();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('touchmove', handleTouchMove);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      gl.deleteTexture(bgTex);
      gl.deleteTexture(heightTex);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [isActive, containerRef]);

  if (!isActive) {
    // Calm, still editorial fallback when reduced motion is enabled or effect is turned off
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute top-0 right-0 h-[520px] w-[520px] translate-x-1/4 -translate-y-1/4 rounded-full opacity-25 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #6A1627 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 left-0 h-[380px] w-[380px] -translate-x-1/3 translate-y-1/4 rounded-full opacity-15 blur-[110px]"
          style={{ background: 'radial-gradient(circle, #9E2A3F 0%, transparent 70%)' }}
        />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
};
