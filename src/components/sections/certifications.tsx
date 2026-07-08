"use client";

import { motion } from "framer-motion";
import { Award, ShieldCheck, Leaf, FileCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function CertificationsSection() {
  const { t } = useLanguage();

  const certs = [
    { icon: Award, label: "100% Organic" },
    { icon: ShieldCheck, label: "FSSAI Certified" },
    { icon: Leaf, label: "Jaivik Bharat" },
    { icon: FileCheck, label: "ISO 9001:2015" }
  ];

  return (
    <section className="py-12 border-b border-border/50 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left shrink-0">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              {t("certifications", "title")}
            </h3>
            <p className="text-muted-foreground">{t("certifications", "subtitle")}</p>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-end gap-6 md:gap-12 w-full">
            {certs.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 bg-background/50 px-4 py-2 rounded-full border border-border/50 shadow-sm"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-sm">{cert.label}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
