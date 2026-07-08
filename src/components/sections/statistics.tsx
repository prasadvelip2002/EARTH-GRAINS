"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export function StatisticsSection() {
  const { t } = useLanguage();

  const stats = t("statistics", "stats") as { value: string; label: string }[];

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-primary-foreground/20">
          {stats && stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`flex flex-col items-center justify-center text-center ${index === 0 ? '' : 'pl-4'}`}
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 tracking-tighter">
                {stat.value}
              </div>
              <div className="text-primary-foreground/80 font-medium text-sm md:text-base uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
