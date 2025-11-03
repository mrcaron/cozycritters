export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stripePriceId?: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Cotton Candy Bunny',
    description: 'Adorable soft pink bunny with floppy ears, perfect for cuddling. Handmade with premium cotton yarn.',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=800&auto=format&fit=crop',
    category: 'Bunnies',
    stripePriceId: 'price_bunny_1'
  },
  {
    id: '2',
    name: 'Honey Bear',
    description: 'Sweet little bear in warm honey tones. Each bear is uniquely crafted with love.',
    price: 2799,
    image: 'https://images.unsplash.com/photo-1551515919-b1c0f7b15e21?w=800&auto=format&fit=crop',
    category: 'Bears',
    stripePriceId: 'price_bear_1'
  },
  {
    id: '3',
    name: 'Ocean Octopus',
    description: 'Cheerful octopus with eight wiggly tentacles. Available in ocean blue and coral pink.',
    price: 3299,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&auto=format&fit=crop',
    category: 'Sea Creatures',
    stripePriceId: 'price_octopus_1'
  },
  {
    id: '4',
    name: 'Forest Fox',
    description: 'Clever little fox with a fluffy tail. Handcrafted in rustic orange and cream colors.',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=800&auto=format&fit=crop',
    category: 'Woodland',
    stripePriceId: 'price_fox_1'
  },
  {
    id: '5',
    name: 'Sleepy Sloth',
    description: 'Dreamy sloth with a sweet smile. Made with ultra-soft yarn for maximum coziness.',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1612467425601-0e0a1b814278?w=800&auto=format&fit=crop',
    category: 'Woodland',
    stripePriceId: 'price_sloth_1'
  },
  {
    id: '6',
    name: 'Sunny Chick',
    description: 'Bright yellow baby chick with tiny wings. Perfect spring decoration or gift.',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1598224375535-8e3139e5a28a?w=800&auto=format&fit=crop',
    category: 'Birds',
    stripePriceId: 'price_chick_1'
  },
  {
    id: '7',
    name: 'Rainbow Unicorn',
    description: 'Magical unicorn with rainbow mane and sparkly horn. Every little dreamer\'s favorite.',
    price: 3799,
    image: 'https://images.unsplash.com/photo-1567360425618-1594206637d2?w=800&auto=format&fit=crop',
    category: 'Fantasy',
    stripePriceId: 'price_unicorn_1'
  },
  {
    id: '8',
    name: 'Cozy Cat',
    description: 'Curled up kitty cat in soft gray yarn. Purr-fect for cat lovers!',
    price: 2699,
    image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&auto=format&fit=crop',
    category: 'Cats',
    stripePriceId: 'price_cat_1'
  }
];

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category === category);
}

export const categories = Array.from(new Set(products.map(p => p.category)));
