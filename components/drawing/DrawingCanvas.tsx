"use client";

import { useRef, useState } from "react";
import { Circle, Eraser, Highlighter, Minus, PenLine, Square, Trash2 } from "lucide-react";

type Tool = "pen" | "highlighter" | "eraser" | "line" | "rect" | "circle";

const tools: Array<{ id: Tool; label: string; icon: typeof PenLine }> = [
  { id: "pen", label: "Pen", icon: PenLine },
  { id: "highlighter", label: "Highlighter", icon: Highlighter },
  { id: "eraser", label: "Eraser", icon: Eraser },
  { id: "line", label: "Line", icon: Minus },
  { id: "rect", label: "Box", icon: Square },
  { id: "circle", label: "Circle", icon: Circle },
];

export function DrawingCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tool, setTool] = useState<Tool>("pen");
  const [color, setColor] = useState("#2557D6");
  const [width, setWidth] = useState(4);
  const [isDrawing, setIsDrawing] = useState(false);

  function setupCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    if (canvas.width !== rect.width * ratio || canvas.height !== rect.height * ratio) {
      canvas.width = rect.width * ratio;
      canvas.height = rect.height * ratio;
      const context = canvas.getContext("2d");
      context?.scale(ratio, ratio);
    }
    return { canvas, rect, context: canvas.getContext("2d") };
  }

  function pointerPosition(event: React.PointerEvent<HTMLCanvasElement>) {
    const setup = setupCanvas();
    if (!setup) return null;
    return {
      context: setup.context,
      x: event.clientX - setup.rect.left,
      y: event.clientY - setup.rect.top,
      pressure: event.pressure || 0.5,
    };
  }

  function startDrawing(event: React.PointerEvent<HTMLCanvasElement>) {
    const position = pointerPosition(event);
    if (!position?.context) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDrawing(true);
    position.context.beginPath();
    position.context.moveTo(position.x, position.y);
  }

  function draw(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!isDrawing) return;
    const position = pointerPosition(event);
    if (!position?.context) return;

    const context = position.context;
    const pressureWidth = Math.max(1, width * position.pressure * 1.6);
    context.lineCap = "round";
    context.lineJoin = "round";
    context.globalAlpha = tool === "highlighter" ? 0.32 : 1;
    context.globalCompositeOperation = tool === "eraser" ? "destination-out" : "source-over";
    context.strokeStyle = tool === "highlighter" ? "#E8A317" : color;
    context.lineWidth = tool === "eraser" ? width * 3 : pressureWidth;
    context.lineTo(position.x, position.y);
    context.stroke();
  }

  function stopDrawing() {
    setIsDrawing(false);
    const context = canvasRef.current?.getContext("2d");
    if (context) {
      context.globalAlpha = 1;
      context.globalCompositeOperation = "source-over";
    }
  }

  function clearCanvas() {
    const setup = setupCanvas();
    if (!setup?.context) return;
    setup.context.clearRect(0, 0, setup.rect.width, setup.rect.height);
  }

  return (
    <div className="grid gap-3">
      <div className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-2 shadow-sm">
        <canvas
          ref={canvasRef}
          className="h-[62dvh] w-full touch-none rounded-md bg-white"
          onPointerDown={startDrawing}
          onPointerMove={draw}
          onPointerUp={stopDrawing}
          onPointerCancel={stopDrawing}
          aria-label="Drawing canvas"
        />
      </div>

      <div className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-2 shadow-sm">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {tools.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setTool(item.id)}
                className={`touch-target flex shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-bold ${
                  tool === item.id
                    ? "bg-[rgb(var(--primary))] text-[rgb(var(--primary-contrast))]"
                    : "bg-[rgb(var(--surface-muted))] text-[rgb(var(--text))]"
                }`}
                title={item.label}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
          <button
            onClick={clearCanvas}
            className="touch-target flex shrink-0 items-center gap-2 rounded-lg bg-[rgb(var(--surface-muted))] px-3 text-sm font-bold text-coral"
            title="Clear canvas"
          >
            <Trash2 size={18} />
            <span>Clear</span>
          </button>
        </div>

        <div className="mt-3 grid grid-cols-[1fr_auto] items-center gap-3">
          <input
            type="range"
            min="1"
            max="18"
            value={width}
            onChange={(event) => setWidth(Number(event.target.value))}
            aria-label="Stroke width"
          />
          <input
            type="color"
            value={color}
            onChange={(event) => setColor(event.target.value)}
            className="h-11 w-11 rounded-lg border border-[rgb(var(--border))] bg-transparent"
            aria-label="Stroke color"
          />
        </div>
      </div>
    </div>
  );
}
