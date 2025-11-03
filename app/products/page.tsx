import ProductGrid from '@/components/ProductGrid';

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-dark mb-4">
          Shop All Critters
        </h1>
        <p className="text-xl text-gray-600">
          Browse our complete collection of handmade crochet animals
        </p>
      </div>
      
      <ProductGrid />
    </div>
  );
}
