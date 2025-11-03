export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-dark mb-8 text-center">
        About Cozy Critters
      </h1>

      <div className="prose prose-lg max-w-none">
        <div className="bg-accent rounded-2xl p-8 mb-8">
          <div className="text-6xl text-center mb-4">🧶</div>
          <p className="text-xl text-gray-700 text-center">
            Every stitch tells a story of passion, creativity, and love for handmade crafts.
          </p>
        </div>

        <div className="space-y-6 text-gray-700">
          <h2 className="text-3xl font-bold text-dark">Our Story</h2>
          <p>
            Welcome to Cozy Critters! What started as a hobby in my living room has blossomed 
            into a small business dedicated to creating adorable, handmade crochet animals that 
            bring joy to people of all ages.
          </p>

          <p>
            Each critter is carefully crafted by hand using premium cotton yarn and hypoallergenic 
            filling. I take pride in every stitch, ensuring that each creation meets the highest 
            standards of quality and cuteness!
          </p>

          <h2 className="text-3xl font-bold text-dark mt-8">Why Choose Handmade?</h2>
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="text-primary mr-2">✓</span>
              <span><strong>Unique & Special:</strong> Each critter has its own personality and character</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">✓</span>
              <span><strong>Quality Materials:</strong> Premium cotton yarn that's soft, durable, and safe</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">✓</span>
              <span><strong>Made with Love:</strong> Hundreds of stitches and hours of work go into each piece</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">✓</span>
              <span><strong>Sustainable:</strong> Supporting small businesses and reducing mass production</span>
            </li>
          </ul>

          <h2 className="text-3xl font-bold text-dark mt-8">The Process</h2>
          <p>
            Creating each critter is a labor of love that can take anywhere from 4 to 12 hours, 
            depending on the complexity. From selecting the perfect yarn colors to adding those 
            final embroidered details, every step is done with care and attention.
          </p>

          <div className="bg-secondary rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-dark mb-3">Thank You! 💝</h3>
            <p className="text-gray-700">
              Your support means the world to me and helps keep this small business thriving. 
              Every purchase allows me to continue doing what I love while bringing smiles to 
              faces around the world.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
