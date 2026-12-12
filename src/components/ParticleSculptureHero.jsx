
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import "./ParticleSculptureHero.css";

const TOPOLOGIES = [
  {
    id: "cardboard",
    code: "MAT_01",
    label: "Corrugated Fold",
    desc: "Layered cellulose sheets",
  },
  {
    id: "textile",
    code: "MAT_02",
    label: "Woven Fiber",
    desc: "Interlaced organic threads",
  },
  {
    id: "wood",
    code: "MAT_03",
    label: "Timber Grain",
    desc: "Natural grain structures",
  },
  {
    id: "polymer",
    code: "MAT_04",
    label: "Molded Polymer",
    desc: "Fluid recycled forms",
  },
];

export default function ParticleSculptureHero({ onUploadClick }) {
  const containerRef = useRef(null);
  const targetPositionsRef = useRef(null);
  const sculptureRef = useRef(null);
  const [activeShape, setActiveShape] = useState("cardboard");

  /* =====================================
     GENERATE MATERIAL FORMATIONS
  ===================================== */

  const generateShape = (type, array, count) => {
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      let x = 0;
      let y = 0;
      let z = 0;

      if (type === "cardboard") {
        const layer = i % 7;
        const u = ((i / count) * 2 - 1) * 3.1;
        const v = (Math.random() - 0.5) * 2.1;

        x = u;
        y =
          (layer - 3) * 0.16 +
          Math.sin(u * 1.3 + layer) * 0.3;
        z = v + Math.cos(u * 0.8) * 0.3;
      }

      else if (type === "textile") {
        const u = ((i % 150) / 150 - 0.5) * 5.2;
        const v =
          (Math.floor(i / 150) / (count / 150) - 0.5) * 4;

        x = u;
        y =
          Math.sin(u * 2) * Math.cos(v * 2) * 0.7 +
          (Math.random() - 0.5) * 0.08;
        z = v;
      }

      else if (type === "wood") {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.sqrt(Math.random()) * 2.1;

        x = Math.cos(angle) * radius;
        y = (Math.random() - 0.5) * 3;
        z = Math.sin(angle) * radius;
      }

      else if (type === "polymer") {
        const t = (i / count) * Math.PI * 2;
        const spread = (Math.random() - 0.5) * 0.4;
        const r = 1.8 + Math.cos(3 * t) * 0.65;

        x = r * Math.cos(2 * t) + spread;
        y = r * Math.sin(2 * t) + spread;
        z = Math.sin(3 * t) * 1.1;
      }

      array[i3] = x;
      array[i3 + 1] = y;
      array[i3 + 2] = z;
    }
  };

  /* =====================================
     THREE.JS SCENE
  ===================================== */

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const PARTICLE_COUNT = 30000;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    camera.position.set(0, 0, 9.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    container.appendChild(renderer.domElement);

    /* PARTICLE GEOMETRY */

    const geometry = new THREE.BufferGeometry();

    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const targetPositions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    generateShape(
      "cardboard",
      targetPositions,
      PARTICLE_COUNT
    );

    targetPositionsRef.current = {
      array: targetPositions,
      count: PARTICLE_COUNT,
    };

    /* COLOUR PALETTE */

    const deepTeal = new THREE.Color("#1B2A2A");
    const copper = new THREE.Color("#9E5834");
    const kraft = new THREE.Color("#A68A68");
    const patina = new THREE.Color("#38645D");

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;

      positions[i3] =
        targetPositions[i3] +
        (Math.random() - 0.5) * 3;

      positions[i3 + 1] =
        targetPositions[i3 + 1] +
        (Math.random() - 0.5) * 3;

      positions[i3 + 2] =
        targetPositions[i3 + 2] +
        (Math.random() - 0.5) * 3;

      let color;

      const random = Math.random();

      if (random > 0.86) {
        color = copper.clone();
      } else if (random > 0.65) {
        color = patina.clone();
      } else if (random > 0.35) {
        color = kraft.clone();
      } else {
        color = deepTeal.clone();
      }

      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    geometry.setAttribute(
      "color",
      new THREE.BufferAttribute(colors, 3)
    );

    /* PARTICLE MATERIAL */

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const sculpture = new THREE.Points(
      geometry,
      particleMaterial
    );

    sculpture.rotation.x = 0.25;
    sculptureRef.current = sculpture;

    scene.add(sculpture);

    /* CURSOR INTERACTION */

    const mouse = new THREE.Vector2(-999, -999);

    const raycaster = new THREE.Raycaster();

    const plane = new THREE.Plane(
      new THREE.Vector3(0, 0, 1),
      0
    );

    const cursor3D = new THREE.Vector3(
      999,
      999,
      999
    );

    let isPointerInside = false;

    const handlePointerMove = (event) => {
      const rect = container.getBoundingClientRect();

      mouse.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

      mouse.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      const hit = raycaster.ray.intersectPlane(
        plane,
        cursor3D
      );

      isPointerInside = Boolean(hit);
    };

    const handlePointerLeave = () => {
      isPointerInside = false;
      cursor3D.set(999, 999, 999);
    };

    /* CLICK BURST */

    const handlePointerDown = () => {
      if (!isPointerInside) return;

      const pos = geometry.attributes.position.array;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;

        const dx = pos[i3] - cursor3D.x;
        const dy = pos[i3 + 1] - cursor3D.y;
        const dz = pos[i3 + 2] - cursor3D.z;

        const distance = Math.sqrt(
          dx * dx + dy * dy + dz * dz
        );

        if (distance < 2.3 && distance > 0.01) {
          const force = (1 - distance / 2.3) * 0.55;

          velocities[i3] += (dx / distance) * force;
          velocities[i3 + 1] += (dy / distance) * force;
          velocities[i3 + 2] += (dz / distance) * force;
        }
      }
    };

    container.addEventListener(
      "pointermove",
      handlePointerMove
    );

    container.addEventListener(
      "pointerleave",
      handlePointerLeave
    );

    container.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    /* ANIMATION */

    const clock = new THREE.Clock();

    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();

      sculpture.rotation.y =
        Math.sin(elapsed * 0.22) * 0.28;

      sculpture.rotation.x =
        0.25 + Math.sin(elapsed * 0.18) * 0.06;

      const localCursor = cursor3D.clone();

      sculpture.worldToLocal(localCursor);

      const pos = geometry.attributes.position.array;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;

        const dx = pos[i3] - localCursor.x;
        const dy = pos[i3 + 1] - localCursor.y;
        const dz = pos[i3 + 2] - localCursor.z;

        const distanceSquared =
          dx * dx + dy * dy + dz * dz;

        /* CURSOR REPULSION */

        if (
          isPointerInside &&
          distanceSquared < 2.3 * 2.3 &&
          distanceSquared > 0.0001
        ) {
          const distance = Math.sqrt(distanceSquared);

          const force =
            (1 - distance / 2.3) * 0.055;

          velocities[i3] += dx * force;
          velocities[i3 + 1] += dy * force;
          velocities[i3 + 2] += dz * force;
        }

        /* RETURN TO TARGET FORM */

        velocities[i3] +=
          (targetPositions[i3] - pos[i3]) * 0.045;

        velocities[i3 + 1] +=
          (targetPositions[i3 + 1] - pos[i3 + 1]) * 0.045;

        velocities[i3 + 2] +=
          (targetPositions[i3 + 2] - pos[i3 + 2]) * 0.045;

        /* AMBIENT MOVEMENT */

        velocities[i3] +=
          Math.sin(elapsed + i * 0.01) * 0.00012;

        velocities[i3 + 1] +=
          Math.cos(elapsed * 0.8 + i * 0.01) * 0.00012;

        /* FRICTION */

        velocities[i3] *= 0.86;
        velocities[i3 + 1] *= 0.86;
        velocities[i3 + 2] *= 0.86;

        /* UPDATE PARTICLE POSITION */

        pos[i3] += velocities[i3];
        pos[i3 + 1] += velocities[i3 + 1];
        pos[i3 + 2] += velocities[i3 + 2];
      }

      geometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    /* RESPONSIVE RESIZE */

    const handleResize = () => {
      if (!container) return;

      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    /* CLEANUP */

    return () => {
      cancelAnimationFrame(frameId);

      window.removeEventListener(
        "resize",
        handleResize
      );

      container.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      container.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );

      container.removeEventListener(
        "pointerdown",
        handlePointerDown
      );

      geometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }

      targetPositionsRef.current = null;
      sculptureRef.current = null;
    };
  }, []);

  /* =====================================
     CHANGE MATERIAL FORMATION
  ===================================== */

  const handleTopologyChange = (shapeId) => {
    setActiveShape(shapeId);

    if (!targetPositionsRef.current) return;

    generateShape(
      shapeId,
      targetPositionsRef.current.array,
      targetPositionsRef.current.count
    );
  };

  /* =====================================
     HERO UI
  ===================================== */

  return (
    <section className="af-hero">

      {/* TOP HEADER */}

      <div className="af-hero-top">

        <div className="af-hero-heading">
          <span className="af-kicker">
            AFTERFORM // THE AFTERLIFE OF WASTE MATERIALS
          </span>

          <h1 className="af-title">
            Material
            <br />
            <em>intelligence.</em>
          </h1>
        </div>

        <div className="af-hero-cta-block">

          <p className="af-lead">
            Every discarded material holds untapped potential.
            Explore its properties, uncover new possibilities
            and discover what it could become.
          </p>

          <button
            className="af-primary-btn"
            onClick={onUploadClick}
          >
            ANALYSE MATERIAL <span>↗</span>
          </button>

        </div>
      </div>

      {/* INTERACTIVE PARTICLE STAGE */}

      <div className="af-stage-grid">

        <div className="af-canvas-box" ref={containerRef}>

          <div className="af-stage-glow" />

          <div className="af-orbit af-orbit-one" />

          <div className="af-orbit af-orbit-two" />

          <span className="af-canvas-tag">
            FIG 01 // PARTICULATE FORM STUDY
          </span>

          <span className="af-canvas-hint">
            MOVE TO INTERACT · CLICK TO DISPERSE
          </span>

          <span className="af-canvas-index">
            AF—ENGINE / 001
          </span>

          <span className="af-stage-coordinate">
            MATERIAL / REIMAGINED
          </span>

        </div>

        {/* MATERIAL SELECTION */}

        <div className="af-topology-panel">

          <div className="af-panel-heading">
            <span className="af-kicker">
              01 / SUPPORTED WASTE SUBSTRATES
            </span>

            <span className="af-panel-caption">
              SELECT A MATERIAL
            </span>
          </div>

          <div className="af-topology-list">

            {TOPOLOGIES.map((item) => (

              <button
                key={item.id}
                className={`af-topology-btn ${
                  activeShape === item.id ? "active" : ""
                }`}
                onPointerEnter={() =>
                  handleTopologyChange(item.id)
                }
                onFocus={() =>
                  handleTopologyChange(item.id)
                }
                onClick={() =>
                  handleTopologyChange(item.id)
                }
                aria-pressed={activeShape === item.id}
              >

                <div>
                  <strong>{item.label}</strong>

                  <small>{item.desc}</small>
                </div>

                <span className="af-code">
                  {item.code}
                </span>

                <span className="af-active-indicator" />

              </button>

            ))}

          </div>

          <div className="af-panel-footer">
            <span>LIVE PARTICLE SIMULATION</span>
            <span>12K / GRAINS</span>
          </div>

        </div>

      </div>

      {/* BOTTOM FOOTER */}

      <div className="af-hero-bottom">

        <span>
          THE AFTERLIFE OF WASTE MATERIALS.
        </span>

        <span>
          IDENTIFY · UNDERSTAND · REIMAGINE
        </span>

        <span>
          01 — 04 / MATERIAL STUDIES
        </span>

      </div>

    </section>
  );
}
