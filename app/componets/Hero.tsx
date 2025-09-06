"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="text-center py-20 relative">
      <motion.h2
        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl pt-38 font-extrabold mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        3D Character & Model Designer
      </motion.h2>

      <div className="text-gray-200 max-w-xl font-bold text-lg sm:text-xl md:text-2xl font-sans mx-auto relative">
        I Create Realistic 3D Characters, Mascots, and Models for Games, Animations, Rigging in Blender & Zbrush <br />
        <div className="font-bold">We will do your work with happiness</div>
      </div>
    </section>
  );
}
