"use client";

import { motion } from "framer-motion";
import { Droplets, Wheat, CheckCircle2, Truck, Sprout } from "lucide-react";
import { clsx } from "clsx";
import { useLanguage } from "@/context/LanguageContext";

const icons = [Sprout, Droplets, Wheat, CheckCircle2, Truck];

export function ProcessSection() {
  const { t } = useLanguage();
  const processStepsTitles = t("process", "steps") as string[];
  
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2"
          >
            <span className="h-px w-8 bg-primary"></span>
            <span className="text-sm font-semibold text-primary tracking-wider uppercase">{t("process", "subtitle")}</span>
            <span className="h-px w-8 bg-primary"></span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight"
          >
            {t("process", "titleStart")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{t("process", "titleHighlight")}</span>
          </motion.h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Horizontal Line */}
          <div className="absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-primary/20 via-accent/50 to-primary/20 hidden md:block rounded-full"></div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 relative z-10">
            {processStepsTitles.map((title, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center gap-4 text-center group"
              >
                {/* Icon Container */}
                <div className={clsx(
                  "w-24 h-24 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center border-4 border-background bg-muted/50 transition-all duration-300 relative",
                  "group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:border-primary/30 group-hover:shadow-lg group-hover:shadow-primary/25 group-hover:scale-110"
                )}>
                  {(() => {
                    const Icon = icons[index % icons.length];
                    return <Icon className="w-8 h-8 md:w-6 md:h-6 lg:w-8 lg:h-8 text-muted-foreground group-hover:text-white transition-colors" />;
                  })()}
                  
                  {/* Connection dot on the line */}
                  <div className="absolute -z-10 w-full h-full bg-primary/20 rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity blur-md"></div>
                </div>

                {/* Text content */}
                <div>
                  <h3 className="font-bold text-lg md:text-sm lg:text-base group-hover:text-accent transition-colors">
                    {title}
                  </h3>
                  <span className="text-sm text-muted-foreground md:hidden lg:block">
                    {t("process", "stepLabel")} 0{index + 1}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
