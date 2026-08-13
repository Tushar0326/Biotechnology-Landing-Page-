"use client";

import { useRef, useMemo, useCallback, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Line } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion, useMediaQuery } from "./hooks/useReducedMotion";

interface NodeData {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
}

function generateNodes(count: number, radius: number): NodeData[] {
  const nodes: NodeData[] = [];
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = radius * (0.4 + Math.random() * 0.6);
    nodes.push({
      position: new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      ),
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.0012,
        (Math.random() - 0.5) * 0.0012,
        (Math.random() - 0.5) * 0.0012
      ),
    });
  }
  return nodes;
}

function getConnections(
  nodes: NodeData[],
  maxDistance: number
): [THREE.Vector3, THREE.Vector3][] {
  const connections: [THREE.Vector3, THREE.Vector3][] = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dist = nodes[i].position.distanceTo(nodes[j].position);
      if (dist < maxDistance) {
        connections.push([nodes[i].position.clone(), nodes[j].position.clone()]);
      }
    }
  }
  return connections;
}

function MolecularStructure({
  nodeCount,
  mouse,
}: {
  nodeCount: number;
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const reduced = useReducedMotion();

  const nodes = useMemo(() => generateNodes(nodeCount, 2.2), [nodeCount]);
  const connections = useMemo(
    () => getConnections(nodes, 1.1),
    [nodes]
  );

  const positions = useMemo(() => {
    const arr = new Float32Array(nodeCount * 3);
    nodes.forEach((node, i) => {
      arr[i * 3] = node.position.x;
      arr[i * 3 + 1] = node.position.y;
      arr[i * 3 + 2] = node.position.z;
    });
    return arr;
  }, [nodes, nodeCount]);

  useFrame((state) => {
    if (!groupRef.current) return;

    const t = state.clock.elapsedTime;

    if (!reduced) {
      // slow, smooth rotation for premium feel
      groupRef.current.rotation.y = t * 0.04 + mouse.current.x * 0.18;
      groupRef.current.rotation.x = Math.sin(t * 0.04) * 0.07 + mouse.current.y * 0.12;
    }

    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.attributes.position;
        for (let i = 0; i < nodeCount; i++) {
        const node = nodes[i];
        if (!reduced) {
          // gentle movement with damping to avoid jitter/bouncing
          node.position.add(node.velocity);
          // apply slight damping to velocity
          node.velocity.multiplyScalar(0.998);
          const dist = node.position.length();
          if (dist > 2.5 || dist < 0.8) {
            node.velocity.multiplyScalar(-1);
          }
        }
        posAttr.setXYZ(i, node.position.x, node.position.y, node.position.z);
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {connections.map((conn, i) => (
        <Line
          key={i}
          points={conn}
          color="rgba(84,230,194,0.95)"
          transparent
          opacity={0.22}
          lineWidth={0.6}
        />
      ))}

      <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#B7FF4A"
          size={0.055}
          sizeAttenuation
          depthWrite={false}
          opacity={0.95}
        />
      </Points>

      {/* Core glow nodes */}
      {nodes.slice(0, 5).map((node, i) => (
        <mesh key={`glow-${i}`} position={node.position}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial color="#B7FF4A" transparent opacity={0.6} />
        </mesh>
      ))}

      {/* Secondary accent nodes */}
      {nodes.slice(5, 10).map((node, i) => (
        <mesh key={`accent-${i}`} position={node.position}>
          <sphereGeometry args={[0.025, 6, 6]} />
          <meshBasicMaterial color="#54E6C2" transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function Scene({ nodeCount }: { nodeCount: number }) {
  const mouse = useRef({ x: 0, y: 0 });
  const isMobile = useMediaQuery("(max-width: 768px)");

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (isMobile) return;
      mouse.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    },
    [isMobile]
  );

  return (
    <div className="h-full w-full" onPointerMove={handlePointerMove}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 2]} intensity={0.6} />
        <Suspense fallback={null}>
          <MolecularStructure nodeCount={nodeCount} mouse={mouse} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default function MolecularScene() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isSmall = useMediaQuery("(max-width: 640px)");
  const nodeCount = isSmall ? 28 : isMobile ? 40 : 55;

  return (
    <div className="h-full w-full opacity-80 md:opacity-100" aria-hidden="true">
      <Scene nodeCount={nodeCount} />
    </div>
  );
}
