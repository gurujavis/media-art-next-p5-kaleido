"use client";

import { useEffect, useRef, useState } from "react";
import p5Types from "p5";

export default function KaleidoSketch() {
  const containerRef = useRef<HTMLDivElement>(null);
  const p5Ref = useRef<p5Types | null>(null);

  const [paused, setPaused] = useState(false);
  const [showHUD, setShowHUD] = useState(true);
  const [preset, setPreset] = useState(0);

  const pausedRef = useRef(false);
  const presetRef = useRef(0);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    presetRef.current = preset;
  }, [preset]);

  useEffect(() => {
    let instance: p5Types;

    import("p5").then((p5Module) => {
      const p5 = p5Module.default;

      const sketch = (p: p5Types) => {
        let feedbackBuffer: p5Types.Graphics;
        let points: Array<{ x: number; y: number; z: number; offset: number }> = [];
        let time = 0;
        let zoom = 1.0;
        let noiseSeed = 12345;

        // Preset configurations
        const presets = [
          {
            // Ribbon: Single smooth ribbon
            numPoints: 300,
            numRibbons: 1,
            noiseScale: 0.008,
            noiseSpeed: 0.008,
            radius: 250,
            colorSpeed: 0.5,
            strokeWeight: 3,
            zScale: 150,
          },
          {
            // Swarm: Multiple chaotic ribbons
            numPoints: 150,
            numRibbons: 5,
            noiseScale: 0.015,
            noiseSpeed: 0.015,
            radius: 180,
            colorSpeed: 1.2,
            strokeWeight: 2,
            zScale: 200,
          },
          {
            // Lattice: Grid-based geometric structure
            numPoints: 200,
            numRibbons: 3,
            noiseScale: 0.005,
            noiseSpeed: 0.005,
            radius: 220,
            colorSpeed: 0.3,
            strokeWeight: 4,
            zScale: 100,
          },
        ];

        p.setup = () => {
          p.createCanvas(p.windowWidth, p.windowHeight, p.WEBGL);
          feedbackBuffer = p.createGraphics(p.windowWidth, p.windowHeight);

          p.colorMode(p.HSB, 360, 100, 100, 100);
          p.angleMode(p.RADIANS);
          p.noiseSeed(noiseSeed);

          initializePoints();
        };

        const initializePoints = () => {
          const config = presets[presetRef.current];
          points = [];

          for (let r = 0; r < config.numRibbons; r++) {
            for (let i = 0; i < config.numPoints; i++) {
              points.push({
                x: 0,
                y: 0,
                z: 0,
                offset: r * 1000 + i * 10,
              });
            }
          }
        };

        p.draw = () => {
          if (pausedRef.current) return;

          const config = presets[presetRef.current];

          // Draw feedback trail
          p.push();
          p.translate(-p.width / 2, -p.height / 2, 0);
          p.imageMode(p.CORNER);
          p.tint(255, 230); // 90% opacity for trail effect
          p.image(feedbackBuffer, 0, 0);
          p.noTint();
          p.pop();

          // Camera setup
          p.orbitControl();
          p.camera(0, 0, zoom * 800, 0, 0, 0, 0, 1, 0);

          // Clear with low alpha for additive effect
          p.background(0, 0, 0, 5);

          // Update and draw ribbons
          p.blendMode(p.ADD);
          p.noFill();

          let pointIndex = 0;
          for (let r = 0; r < config.numRibbons; r++) {
            p.beginShape();

            for (let i = 0; i < config.numPoints; i++) {
              const angle = (i / config.numPoints) * p.TWO_PI;
              const ribbonOffset = r * 0.3;

              // Base circular position
              let x = p.cos(angle + ribbonOffset) * config.radius;
              let y = p.sin(angle + ribbonOffset) * config.radius;
              let z = 0;

              // Apply 3D noise morphing
              const noiseX = p.noise(
                i * config.noiseScale,
                time * config.noiseSpeed + ribbonOffset,
                r * 0.5
              );
              const noiseY = p.noise(
                i * config.noiseScale + 100,
                time * config.noiseSpeed + ribbonOffset,
                r * 0.5
              );
              const noiseZ = p.noise(
                i * config.noiseScale + 200,
                time * config.noiseSpeed + ribbonOffset,
                r * 0.5
              );

              x += (noiseX - 0.5) * 200;
              y += (noiseY - 0.5) * 200;
              z += (noiseZ - 0.5) * config.zScale;

              // Add spiral motion
              const spiralAngle = time * 0.3 + i * 0.1;
              x += p.cos(spiralAngle) * 30;
              y += p.sin(spiralAngle) * 30;

              points[pointIndex] = { x, y, z, offset: points[pointIndex].offset };

              // Color based on position and time
              const hue = (time * config.colorSpeed * 20 + i * 2 + r * 50) % 360;
              const saturation = 80 + p.sin(time * 0.5 + i * 0.1) * 20;
              const brightness = 90 + p.sin(time * 0.3 + i * 0.05) * 10;

              p.stroke(hue, saturation, brightness, 80);
              p.strokeWeight(config.strokeWeight);

              p.vertex(x, y, z);
              pointIndex++;
            }

            p.endShape(p.CLOSE);
          }

          p.blendMode(p.BLEND);

          // Copy current frame to feedback buffer
          p.push();
          feedbackBuffer.clear();
          feedbackBuffer.push();
          feedbackBuffer.translate(p.width / 2, p.height / 2);
          feedbackBuffer.imageMode(p.CENTER);
          feedbackBuffer.image(p, 0, 0);
          feedbackBuffer.pop();
          p.pop();

          time += 1;
        };

        p.keyPressed = () => {
          if (p.key === " ") {
            setPaused((prev) => !prev);
            return false;
          }
          if (p.key === "r" || p.key === "R") {
            noiseSeed = Math.random() * 100000;
            p.noiseSeed(noiseSeed);
            time = 0;
            return false;
          }
          if (p.key === "h" || p.key === "H") {
            setShowHUD((prev) => !prev);
            return false;
          }
          if (p.key === "1") {
            setPreset(0);
            initializePoints();
            time = 0;
            return false;
          }
          if (p.key === "2") {
            setPreset(1);
            initializePoints();
            time = 0;
            return false;
          }
          if (p.key === "3") {
            setPreset(2);
            initializePoints();
            time = 0;
            return false;
          }
        };

        p.mouseWheel = (event: any) => {
          zoom += event.delta * 0.0005;
          zoom = p.constrain(zoom, 0.3, 3.0);
          return false;
        };

        p.windowResized = () => {
          p.resizeCanvas(p.windowWidth, p.windowHeight);
          feedbackBuffer.resizeCanvas(p.windowWidth, p.windowHeight);
        };
      };

      instance = new p5(sketch, containerRef.current!);
      p5Ref.current = instance;
    });

    return () => {
      instance?.remove();
    };
  }, []);

  const presetNames = ["Ribbon", "Swarm", "Lattice"];

  return (
    <>
      <div ref={containerRef} className="fixed inset-0 z-0" />

      {showHUD && (
        <div className="fixed top-4 left-4 z-10 max-w-sm select-none pointer-events-auto">
          <div className="bg-black/60 backdrop-blur-md rounded-xl border border-white/20 p-4 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-1">
              Kaleidoscope
            </h2>
            <p className="text-sm text-gray-300 mb-3">
              3D ribbon sculpture with feedback trails
            </p>

            <div className="mb-3 flex gap-2">
              {presetNames.map((name, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setPreset(i);
                    if (p5Ref.current) {
                      (p5Ref.current as any).noiseSeed(Math.random() * 100000);
                    }
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                    preset === i
                      ? "bg-white/30 text-white border border-white/50"
                      : "bg-white/10 text-gray-400 border border-white/20 hover:bg-white/20"
                  }`}
                >
                  {i + 1}. {name}
                </button>
              ))}
            </div>

            <div className="text-xs text-gray-400 space-y-1">
              <div>
                <kbd>Space</kbd> {paused ? "Resume" : "Pause"}
              </div>
              <div>
                <kbd>R</kbd> Randomize Seed
              </div>
              <div>
                <kbd>H</kbd> Toggle HUD
              </div>
              <div>
                <kbd>1/2/3</kbd> Switch Presets
              </div>
              <div>
                <kbd>Mouse Drag</kbd> Rotate Camera
              </div>
              <div>
                <kbd>Mouse Wheel</kbd> Zoom In/Out
              </div>
            </div>

            {paused && (
              <div className="mt-3 pt-3 border-t border-white/20 text-center">
                <span className="text-yellow-400 text-sm font-medium">
                  ⏸ PAUSED
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      <button
        onClick={() => setShowHUD((prev) => !prev)}
        className="fixed top-4 right-4 z-20 w-10 h-10 bg-white/10 hover:bg-white/20
                   border border-white/30 rounded-lg text-white text-lg font-bold
                   transition-colors shadow-lg backdrop-blur-sm"
        aria-label="Toggle HUD"
      >
        {showHUD ? "×" : "?"}
      </button>
    </>
  );
}
