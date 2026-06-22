"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import { Globe, Users, Shield, TrendingUp } from "lucide-react";
import * as THREE from "three";
import { SectionHeader } from "@/components/shared/SectionHeader";

function GlobeMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.15;
  });
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.5, 32, 32]} />
      <meshBasicMaterial color="#6E00FF" wireframe transparent opacity={0.3} />
    </mesh>
  );
}

export function Community() {
  const pillars = [
    { icon: Globe, title: "Global Participation", description: "Borderless community across nations" },
    { icon: Users, title: "Community Governance", description: "Decisions driven by the community" },
    { icon: Shield, title: "Transparency", description: "Open, verifiable blockchain operations" },
    { icon: TrendingUp, title: "Sustainable Growth", description: "Long-term ecosystem expansion" },
  ];

  return (
    <section id="community" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-royal-purple/5 to-transparent" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          label="Community"
          title="Global Community"
          subtitle="Royal Rover is more than a platform — it's a movement towards financial freedom, community growth, and a decentralized future for all."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="h-80 lg:h-96">
            <Canvas camera={{ position: [0, 0, 4] }}>
              <ambientLight intensity={0.5} />
              <GlobeMesh />
            </Canvas>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bento-card rounded-2xl p-5"
              >
                <pillar.icon className="mb-3 text-royal-gold" size={28} />
                <h3 className="font-semibold text-white">{pillar.title}</h3>
                <p className="mt-1 text-xs text-white/50">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
