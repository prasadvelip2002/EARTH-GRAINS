"use client";

import { motion } from "framer-motion";
import { Sprout, User, HandHeart, ShoppingBasket, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const icons = [Sprout, HandHeart, ShoppingBasket, User, Globe];

export function TrustSection() {
  const { t } = useLanguage();
  const pillars = t("trust", "pillars") as { label: string; sub: string }[];
  return (
    <section className="py-16 relative bg-muted/50 border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center text-center gap-4 max-w-[150px]"
            >
              <div className="p-4 rounded-full bg-background border border-border shadow-sm text-primary">
                {(() => {
                  const Icon = icons[index % icons.length];
                  return <Icon size={32} strokeWidth={1.5} />;
                })()}
              </div>
              <div>
                <h3 className="font-bold text-sm tracking-wide text-foreground">{pillar.label}</h3>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mt-1">
                  {pillar.sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
