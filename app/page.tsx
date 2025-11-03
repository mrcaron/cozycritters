import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import Features from '@/components/Features';

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-dark">
          Our Handcrafted Collection
        </h2>
        <ProductGrid />
      </section>
    </>
  );
}
