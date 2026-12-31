"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Package, ArrowRight } from "lucide-react";
import { productsData, productCategories } from "@/data/products";
import { siteConfig } from "@/data/config";
import { Section, Container } from "@/components/ui/section";

export default function ProductGrid() {
  const [category, setCategory] = React.useState("All");

  const filtered = category === "All"
    ? productsData
    : productsData.filter((p) => p.category === category);

  return (
    <Section padding="xl" background="white">
      <Container>
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-10">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-accent" />
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              Product Catalog
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {productCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  category === cat
                    ? "bg-primary text-white shadow-sm"
                    : "border border-surface bg-white text-neutral-600 hover:bg-surface hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: filtered.indexOf(product) * 0.05 }}
              className="group rounded-2xl overflow-hidden border border-surface bg-white shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  fill unoptimized unoptimized
                  sizes="(max-width: 768px) 100vw, 360px"
                 unoptimized/>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-opacity duration-300" />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white text-primary text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-neutral-600 line-clamp-2 mb-5">
                  {product.description}
                </p>
                <div className="space-y-2 mb-6">
                  <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                    Specifications
                  </h4>
                  <ul className="space-y-1 text-sm text-neutral-600">
                    {product.specifications.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-accent mt-2 flex-shrink-0" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-xs text-accent font-bold mb-6">
                  {product.inquiryNote}
                </p>
                <Link href="/contact">
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary/90 transition-colors">
                    Request a Quote <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <p className="text-neutral-500">No products found in this category.</p>
            </div>
          )}
        </div>

        <div className="mt-16 text-center border-t border-surface/50 pt-10">
          <p className="text-neutral-600 mb-4">
            Representative product photography. Available for bulk order
            inquiry and commercial distribution.
          </p>
          <Link href="/contact">
            <button className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-white font-medium rounded-xl hover:bg-accent/90 transition-colors">
              Bulk Order Inquiry <ArrowRight className="h-4 w-4" />
            </button>
          </Link>
        </div>
      </Container>
    </Section>
  );
}




