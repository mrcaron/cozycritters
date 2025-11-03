export default function Features() {
  const features = [
    {
      icon: '🧶',
      title: 'Handmade Quality',
      description: 'Each critter is carefully crafted by hand with premium cotton yarn'
    },
    {
      icon: '💝',
      title: 'Perfect Gifts',
      description: 'Unique and thoughtful presents for loved ones of all ages'
    },
    {
      icon: '🌈',
      title: 'Custom Colors',
      description: 'Many items available in different color variations'
    },
    {
      icon: '📦',
      title: 'Fast Shipping',
      description: 'Carefully packaged and shipped within 2-3 business days'
    }
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center space-y-3">
              <div className="text-5xl">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-dark">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
