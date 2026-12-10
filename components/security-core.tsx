"use client"

import { useState, type CSSProperties } from "react"
import { Activity, Database, LockKeyhole, Pause, Play, ShieldCheck } from "lucide-react"

import { BrandMark } from "@/components/brand-mark"
import styles from "./security-core.module.css"

const nodes = [
  { label: "Accesos", icon: LockKeyhole, position: "topLeft", x: 100, y: 95 },
  { label: "Conexiones", icon: ShieldCheck, position: "topRight", x: 380, y: 95 },
  { label: "Actividad", icon: Activity, position: "bottomLeft", x: 100, y: 385 },
  { label: "Respaldos", icon: Database, position: "bottomRight", x: 380, y: 385 },
] as const

export function SecurityCore() {
  const [paused, setPaused] = useState(false)

  return (
    <figure className={styles.figure} data-paused={paused} aria-label="Núcleo de protección Alumnix">
      <div className={styles.scene}>
        <div className={styles.outerRing} aria-hidden="true" />
        <div className={styles.movingRing} aria-hidden="true" />
        <svg className={styles.connections} viewBox="0 0 480 480" fill="none" aria-hidden="true">
          {nodes.map((node, index) => (
            <g key={node.label}>
              <path d={`M ${node.x} ${node.y} L 240 240`} className={styles.line} />
              <circle
                cx={node.x} cy={node.y} r="3"
                className={styles.traveler}
                style={{ "--travel-x": `${240 - node.x}px`, "--travel-y": `${240 - node.y}px`, animationDelay: `${index * -1.7}s` } as CSSProperties}
              />
            </g>
          ))}
          <circle cx="240" cy="52" r="4" className={styles.blueDot} />
          <circle cx="240" cy="428" r="4" className={styles.greenDot} />
        </svg>
        <div className={styles.core}><BrandMark className="w-1/2" /></div>
        <ul className={styles.nodes} aria-label="Aspectos de seguridad">
          {nodes.map((node, index) => (
            <li key={node.label} className={`${styles.node} ${styles[node.position]}`} style={{ animationDelay: `${index * -1.5}s` }}>
              <node.icon className={styles.icon} aria-hidden="true" />
              <span>{node.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <button type="button" className={styles.motionControl} onClick={() => setPaused((value) => !value)} aria-pressed={paused} aria-label="Pausar animación del núcleo de protección">
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        {paused ? "Reanudar animación" : "Pausar animación"}
      </button>
      <figcaption className="sr-only">Isotipo original de Alumnix conectado con accesos, conexiones, actividad y respaldos. Representación conceptual.</figcaption>
    </figure>
  )
}
