import { useState } from 'react';
import { motion } from 'framer-motion';
import { getFeaturedProducts, getProductsByCategory } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductDetail } from '@/components/products/ProductDetail';
import { Product } from '@/contexts/CartContext';

export function BeginSection(): JSX.Element {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const featuredProducts = getFeaturedProducts();

  const categories = [
    {
      id: 'premature',
      title: 'Premature Care',
      description: 'For the earliest arrivals. Gentle, considered, protective.',
      image:
        'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1600&q=80&auto=format&fit=crop',
    },
    {
      id: 'newborn',
      title: 'Newborn',
      description: 'The first weeks. Essential pieces for essential moments.',
      image:
        'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=1600&q=80&auto=format&fit=crop',
    },
    {
      id: 'gift-set',
      title: 'Gift Sets',
      description: 'Thoughtfully composed collections for meaningful giving.',
      image:
        'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1600&q=80&auto=format&fit=crop',
    },
  ];

  // Hero background image (kept as before)
  const heroImage =
    "https://img.freepik.com/free-photo/cozy-nursery-with-toys-crib_23-2151998885.jpg?t=st=1770713250~exp=1770716850~hmac=ff1ef8ee8c196060a1038b3e3d832917a73866ff59b4ee1ad6ad751351e9a1fb&w=740";

  return (
    <section id="begin" className="min-h-screen text-center">
      {/* Hero */}
      <div
        className="h-screen flex items-center relative overflow-hidden"
        style={{
          // linear gradient to black (overlay) + background image
          backgroundImage: ` linear-gradient(rgb(255 255 255 / 55%), rgb(255 255 255 / 55%)), url('${heroImage}')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
        aria-label="Hero: For the Earliest Arrivals"
      >
        {/* optional additional overlay to help text contrast (keeps overlay semantics) */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          {/* retains a subtle top-to-bottom fade if you want more darkening on top/bottom */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />
        </div>

        {/* Content: left text + right PNG (stacked on mobile) */}
        <div className="container-luxury relative z-10 px-4 w-full text-center">
          <div className="flex-col lg:flex-row items-center justify-center gap-8">
            {/* Left column: text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className=""
            >
              <p className="text-caption text-black  mb-6 underline underline-offset-8">
                A Care-Led Institution
              </p>
              <h1 className="text-editorial-2xl font-serif mb-8">
                For The Earliest Arrivals
              
                
              </h1>
              <p className="text-black text-muted-foreground max-w-xl mx-auto">
                Premature and newborn essentials designed with the discipline of care,
                not the urgency of commerce.
              </p>

              {/* CTA / indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.1 }}
                className="mt-8"
              >
                <p className="text-xs text-black tracking-widest uppercase">
                  Scroll to begin
                </p>
              </motion.div>
            </motion.div>

            {/* Right column: PNG illustration (hidden on small screens) */}
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="hidden lg:flex lg:w-1/2 justify-end items-start"
              aria-hidden
            >
            </motion.div>
          </div>
        </div>
      </div>

      {/* Brand Philosophy */}
      <div className="section-padding">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-editorial-lg font-serif mb-8">Our Purpose</h2>
            <p className="text-editorial-md text-muted-foreground leading-relaxed">
              AVONTAÉ exists for families navigating the most delicate beginnings.
              Every stitch, every seam, every fabric choice reflects our understanding
              that some arrivals need gentler care. We create for premature babies,
              newborns, and infants up to twelve months—because the early days deserve
              considered attention.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stage-Based Care */}
      <div className="section-padding bg-secondary/30">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-caption text-muted-foreground mb-4">Collections</p>
            <h2 className="text-editorial-lg font-serif">Stage-Based Care</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {categories.map((category, index) => (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group cursor-pointer text-center"
              >
                <div className="aspect-[4/5] bg-accent rounded-sm overflow-hidden mb-6">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-xl mb-2">{category.title}</h3>
                <p className="text-body text-muted-foreground">{category.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="section-padding">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-caption text-muted-foreground mb-4">The Collection</p>
            <h2 className="text-editorial-lg font-serif">Selected Pieces</h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredProducts.map((product, index) => (
              <div key={product.id} className="text-center">
                <ProductCard
                  product={product}
                  index={index}
                  onClick={() => setSelectedProduct(product)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProductDetail
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}

export default BeginSection;
