import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-accent via-secondary to-pink-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-dark leading-tight">
              Handcrafted
              <span className="text-primary block">Crochet Critters</span>
            </h1>
            <p className="text-xl text-gray-700">
              Each adorable animal is lovingly handmade with premium yarn. 
              Unique, cozy, and perfect for gifting or collecting.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products" className="btn-primary text-center">
                Shop Collection
              </Link>
              <Link href="/about" className="btn-secondary text-center">
                Our Story
              </Link>
            </div>
          </div>

          <div className="relative h-96 md:h-[500px]">
            <div className="absolute inset-0 bg-white/50 backdrop-blur-sm rounded-3xl shadow-2xl p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">🧶</div>
                <p className="text-2xl font-semibold text-dark">Handmade with Love</p>
                <p className="text-gray-600 mt-2">Premium Quality • Unique Designs</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-10 right-10 text-6xl opacity-20 animate-bounce">🌸</div>
      <div className="absolute bottom-20 left-20 text-5xl opacity-20 animate-pulse">✨</div>
    </section>
  );
}
