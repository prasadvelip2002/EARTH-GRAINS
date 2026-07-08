"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";

export function ProductsSection() {
  const { t } = useLanguage();

  const items = t("products", "items") as { name: string; desc: string; btn: string }[];

  const productsInfo = [
    { primary: "/samba_rice.png", fallback: "/E2.jpeg" },
    { primary: "/black_rice.png", fallback: "/E3.jpeg" },
    { primary: "/groundnut_oil.png", fallback: "/E4.jpeg" },
    { primary: "/ragi_millet.png", fallback: "/E5.jpeg" },
  ];

  return (
    <section id="products" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-primary"></span>
            <span className="text-sm font-semibold text-primary tracking-wider uppercase">{t("products", "subtitle")}</span>
            <span className="h-px w-8 bg-primary"></span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            {t("products", "titleStart")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{t("products", "titleHighlight")}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items && items.map((product, index) => {
            const info = productsInfo[index % productsInfo.length];
            return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative flex flex-col h-full bg-background rounded-3xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden bg-muted">
                <img
                  src={info.primary}
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null; // Prevent infinite loop
                    e.currentTarget.src = info.fallback;
                  }}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{product.name}</h3>
                <p className="text-muted-foreground text-sm mb-6 flex-1">{product.desc}</p>
                <Button className="w-full rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all border-0 group-hover:shadow-md">
                  {product.btn}
                </Button>
              </div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
