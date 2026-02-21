export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-none">
              Step Into
              <span className="block text-amber-500 mt-2">Excellence</span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-lg">
              Premium footwear designed for those who demand the extraordinary. Every step, a statement.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-4 bg-amber-500 text-black font-semibold rounded-full hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/50 hover:shadow-amber-500/70">
                Shop Collection
              </button>
              <button className="px-8 py-4 border border-zinc-700 rounded-full hover:border-amber-500/50 transition-all">
                Learn More
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-amber-500/20 blur-3xl rounded-full"></div>
            <img
              src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80"
              alt="Premium Shoes"
              className="relative rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16">
            Why Choose <span className="text-amber-500">Us</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Premium Quality",
                description: "Handcrafted with the finest materials for unmatched durability and comfort.",
                icon: "✨"
              },
              {
                title: "Modern Design",
                description: "Contemporary aesthetics that blend seamlessly with any style.",
                icon: "🎨"
              },
              {
                title: "Perfect Fit",
                description: "Engineered for all-day comfort with precision sizing.",
                icon: "👟"
              }
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-zinc-900 to-zinc-950 p-8 rounded-3xl border border-zinc-800 hover:border-amber-500/50 transition-all shadow-lg hover:shadow-amber-500/20"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-amber-500">{feature.title}</h3>
                <p className="text-zinc-400 text-lg">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Showcase */}
      <section className="py-32 px-6 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16">
            Featured <span className="text-amber-500">Collection</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Urban Elite",
                price: "$299",
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80"
              },
              {
                name: "Classic Noir",
                price: "$349",
                image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80"
              },
              {
                name: "Sport Luxe",
                price: "$279",
                image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80"
              }
            ].map((product, idx) => (
              <div
                key={idx}
                className="group relative bg-zinc-900 rounded-3xl overflow-hidden hover:scale-105 transition-transform duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-3xl font-bold text-amber-500">{product.price}</span>
                    <button className="px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-amber-500 transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative bg-gradient-to-br from-zinc-900 to-black p-16 rounded-3xl border border-zinc-800 shadow-2xl">
            <div className="absolute inset-0 bg-amber-500/5 blur-3xl rounded-3xl"></div>
            <div className="relative z-10">
              <h2 className="text-5xl font-bold mb-6">
                Ready to Elevate Your Style?
              </h2>
              <p className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto">
                Join thousands of satisfied customers who&apos;ve discovered the perfect blend of comfort and style.
              </p>
              <button className="px-12 py-5 bg-amber-500 text-black text-lg font-bold rounded-full hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/50 hover:shadow-amber-500/70">
                Explore Collection
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center text-zinc-500">
          <p className="text-lg">© 2024 Premium Footwear. Crafted with excellence.</p>
        </div>
      </footer>
    </div>
  );
}
