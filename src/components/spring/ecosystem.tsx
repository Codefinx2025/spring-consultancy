import { useState, useEffect } from "react";
import { ArrowUpRight, Minus, Plus, RotateCcw } from "lucide-react";
import { TransformWrapper, TransformComponent, useControls } from "react-zoom-pan-pinch";
import { modules } from "../../lib/spring-data";
import { SpringMark } from "./brand";
export function Ecosystem() {
  const [selected, setSelected] = useState("SAP FICO");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const current = modules.find((m) => m.name === selected) ?? modules[0];
  if (!current) return null;
  const Icon = current.icon;
  return (
    <div className="ecosystem">
      <div className="ecosystem-top">
        <span>
          <span className="status-dot" /> ONE CONNECTED SAP ECOSYSTEM
        </span>
        <span className="technical-label">01 — 09</span>
      </div>
      <TransformWrapper
        initialScale={1}
        minScale={0.85}
        maxScale={1.6}
        centerOnInit
        wheel={{ step: 0.035 }}
        doubleClick={{ disabled: true }}
        panning={{ excluded: ["button"] }}
      >
        <TransformComponent wrapperClass="ecosystem-viewport" contentClass="ecosystem-content">
          <div className="architecture">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <svg className="connections" viewBox="0 0 520 430" aria-hidden="true">
              {modules.map((m, i) => {
                const angle = ((i * 40 - 90) * Math.PI) / 180;
                const x = 260 + 190 * Math.cos(angle);
                const y = 215 + 168 * Math.sin(angle);
                return (
                  <line
                    key={m.name}
                    x1="260"
                    y1="215"
                    x2={x}
                    y2={y}
                    className={selected === m.name ? "selected-line" : ""}
                  />
                );
              })}
            </svg>
            <div className="ecosystem-core">
              <SpringMark />
              <strong>
                SPRING<span>.</span>
              </strong>
              <small>YOUR SAP PARTNER</small>
            </div>
            {modules.map((m, i) => {
              const angle = ((i * 40 - 90) * Math.PI) / 180;
              const x = 50 + 36.5 * Math.cos(angle);
              const y = 50 + 39 * Math.sin(angle);
              const ModuleIcon = m.icon;
              return (
                <button
                  key={m.name}
                  className={`module-node ${selected === m.name ? "selected" : ""}`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  onClick={() => setSelected(m.name)}
                  onMouseEnter={() => setSelected(m.name)}
                  onFocus={() => setSelected(m.name)}
                  aria-pressed={selected === m.name}
                >
                  <ModuleIcon size={17} />
                  <span>{m.name}</span>
                </button>
              );
            })}
          </div>
        </TransformComponent>
        <ZoomControls />
      </TransformWrapper>
      <div className="module-info" aria-live="polite">
        <span className="module-info-icon">
          <Icon size={20} />
        </span>
        <div>
          <strong>
            {current.name} <span> / {current.label}</span>
          </strong>
          <p>{current.description}</p>
        </div>
        <ArrowUpRight size={18} />
      </div>
      <div className="ecosystem-bottom">
        {ready ? "Select a module to explore" : "Explore our SAP expertise"}
        <span>CONNECTED BY EXPERTISE</span>
      </div>
    </div>
  );
}

function ZoomControls() {
  const { zoomIn, zoomOut, resetTransform } = useControls();
  return (
    <div className="zoom-controls">
      <button aria-label="Zoom out SAP ecosystem" onClick={() => zoomOut(0.1)}>
        <Minus size={13} />
      </button>
      <button aria-label="Reset SAP ecosystem" onClick={() => resetTransform()}>
        <RotateCcw size={12} />
      </button>
      <button aria-label="Zoom in SAP ecosystem" onClick={() => zoomIn(0.1)}>
        <Plus size={13} />
      </button>
    </div>
  );
}
