"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const images = [
  "/E2.jpeg",
  "/E3.jpeg",
  "/E4.jpeg",
];

export function GalleryMarquee() {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-muted/20 border-y border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 mb-10 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          {t("gallery", "titleStart")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{t("gallery", "titleHighlight")}</span>
        </h2>
      </div>
      
      <div className="relative w-full overflow-hidden flex items-center">
        {/* Left/Right fading gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-32 bg-gradient-to-r from-background to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-32 bg-gradient-to-l from-background to-transparent z-10"></div>

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            ease: "linear",
            duration: 25, 
            repeat: Infinity,
          }}
          className="flex gap-4 md:gap-8 min-w-max px-4 md:px-8"
        >
          {/* We render the images enough times to ensure it covers 200% width and translates -50% for a seamless loop */}
          {[...images, ...images, ...images, ...images].map((src, i) => (
            <div 
              key={i} 
              className="relative w-[280px] h-[200px] md:w-[400px] md:h-[280px] rounded-3xl overflow-hidden shadow-lg flex-shrink-0 border-4 border-background glass"
            >
              <Image
                src={src}
                alt={`Earth & Grains Farm Image ${i}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
