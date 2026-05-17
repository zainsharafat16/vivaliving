export default function LifestyleAffiliateHomepage() {
  const blogPosts = [
    {
      title: '10 Amazon Lifestyle Products That Upgrade Your Home',
      category: 'Home & Living',
      image:
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Best Wellness Gadgets For Better Daily Routine',
      category: 'Fitness',
      image:
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Travel Accessories Worth Buying In 2026',
      category: 'Travel',
      image:
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const reviews = [
    {
      name: 'Portable Blender',
      rating: '4.8',
      description: 'Compact lifestyle gadget perfect for travel and fitness users.',
    },
    {
      name: 'LED Smart Mirror',
      rating: '4.7',
      description: 'Modern smart home essential with premium design aesthetics.',
    },
    {
      name: 'Standing Desk Converter',
      rating: '4.9',
      description: 'One of the top productivity lifestyle upgrades this year.',
    },
  ];
  const categories = [
    {
      title: 'Home & Living',
      image:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Fitness & Wellness',
      image:
        'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Travel Essentials',
      image:
        'https://images.unsplash.com/photo-1502920917128-1aa500764ce7?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Smart Gadgets',
      image:
        'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const products = [
    {
      name: 'Minimal Smart Lamp',
      price: '$39',
      image:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Wireless Fitness Earbuds',
      price: '$59',
      image:
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Travel Organizer Kit',
      price: '$29',
      image:
        'https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans">
      <header className="flex items-center justify-between px-8 py-6 border-b border-white/10 sticky top-0 backdrop-blur bg-[#0f172a]/90 z-50">
        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 to-pink-500 text-transparent bg-clip-text">
          VivaLiving
        </h1>

        <nav className="hidden md:flex gap-8 text-sm font-medium text-white/80">
          <a href="/blog" className="hover:text-cyan-400 transition">
            Blog
          </a>
          <a href="/products" className="hover:text-cyan-400 transition">
            Products
          </a>
          <a href="/about" className="hover:text-cyan-400 transition">
            About
          </a>
           <a href="/reviews" className="hover:text-cyan-400 transition">
            Reviews
          </a>
        </nav>
      </header>

      <section className="px-8 py-20 lg:py-28 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center rounded-full bg-cyan-500/10 border border-cyan-400/30 px-4 py-2 text-cyan-300 text-sm mb-6">
            Trending Lifestyle Finds
          </div>

          <h2 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
            Discover
            <span className="block bg-gradient-to-r from-cyan-400 via-pink-500 to-orange-400 text-transparent bg-clip-text">
              Vibrant Living
            </span>
          </h2>

          <p className="text-lg text-white/70 leading-relaxed mb-8 max-w-xl">
            Explore stylish lifestyle products, smart gadgets, wellness picks, and modern essentials curated from Amazon.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-gradient-to-r from-cyan-400 to-pink-500 text-black font-bold px-6 py-3 rounded-2xl hover:scale-105 transition shadow-2xl">
              Explore Products
            </button>

            <button className="border border-white/20 px-6 py-3 rounded-2xl hover:bg-white/10 transition">
              Read Reviews
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-pink-500 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute bottom-0 right-0 w-52 h-52 bg-cyan-400 rounded-full blur-3xl opacity-30"></div>

          <img
            src="https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=1400&auto=format&fit=crop"
            alt="Lifestyle"
            className="relative rounded-[2rem] shadow-2xl border border-white/10"
          />
        </div>
      </section>

      <section id="categories" className="max-w-7xl mx-auto px-8 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-cyan-400 font-semibold uppercase tracking-widest text-sm mb-2">
              Browse Categories
            </p>
            <h3 className="text-4xl font-bold">Popular Lifestyle Picks</h3>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl border border-white/10 hover:border-cyan-400/50 transition"
            >
              <img
                src={category.image}
                alt={category.title}
                className="h-80 w-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

              <div className="absolute bottom-6 left-6">
                <h4 className="text-2xl font-bold">{category.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="bg-white text-black py-20 px-8 rounded-t-[3rem]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <p className="text-pink-500 font-bold uppercase tracking-widest text-sm mb-2">
              Featured Products
            </p>
            <h3 className="text-5xl font-black">Best Amazon Finds</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 hover:-translate-y-2 transition"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-72 w-full object-cover"
                />

                <div className="p-6">
                  <h4 className="text-2xl font-bold mb-2">{product.name}</h4>
                  <p className="text-gray-500 mb-5">Curated lifestyle essential for modern living.</p>

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black">{product.price}</span>

                    <button className="bg-gradient-to-r from-cyan-400 to-pink-500 text-black font-bold px-5 py-3 rounded-2xl hover:scale-105 transition">
                      View Product
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="max-w-6xl mx-auto px-8 py-20 grid lg:grid-cols-2 gap-12 items-center"
      >
        <div>
          <h3 className="text-5xl font-black mb-6">
            Built For
            <span className="block text-cyan-400">Affiliate Growth</span>
          </h3>

          <p className="text-white/70 text-lg leading-relaxed mb-6">
            This website structure is optimized for Amazon affiliate marketing with modern product showcases, review sections, SEO-friendly layouts, and easy content management.
          </p>

          <ul className="space-y-4 text-white/80">
            <li>✔ Mobile Responsive Design</li>
            <li>✔ Affiliate Product Layouts</li>
            <li>✔ Vibrant Modern UI</li>
            <li>✔ Easy To Expand With Blog Content</li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-cyan-500/20 to-pink-500/20 border border-white/10 rounded-[2rem] p-10 backdrop-blur">
          <h4 className="text-3xl font-bold mb-4">Newsletter Signup</h4>

          <p className="text-white/70 mb-6">
            Get weekly lifestyle recommendations and trending Amazon finds.
          </p>

          <div className="space-y-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder:text-white/50 focus:outline-none"
            />

            <button className="w-full bg-gradient-to-r from-cyan-400 to-pink-500 text-black font-bold py-4 rounded-2xl hover:scale-[1.02] transition">
              Subscribe Now
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#111827] py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14 gap-6">
            <div>
              <p className="text-pink-400 uppercase tracking-[0.3em] text-sm font-bold mb-3">
                Lifestyle Blog
              </p>
              <h3 className="text-5xl font-black">Latest Articles & Guides</h3>
            </div>

            <button className="bg-gradient-to-r from-pink-500 to-cyan-400 text-black font-bold px-6 py-3 rounded-2xl hover:scale-105 transition w-fit">
              View All Articles
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden hover:border-cyan-400/50 transition backdrop-blur"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-72 w-full object-cover"
                />

                <div className="p-8">
                  <span className="inline-flex bg-cyan-400/10 text-cyan-300 px-4 py-2 rounded-full text-sm mb-5">
                    {post.category}
                  </span>

                  <h4 className="text-3xl font-bold mb-5 leading-tight">
                    {post.title}
                  </h4>

                  <button className="text-pink-400 font-bold hover:text-cyan-400 transition">
                    Read Article →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white text-black py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-cyan-500 uppercase tracking-[0.3em] text-sm font-bold mb-3">
              Product Reviews
            </p>
            <h3 className="text-5xl font-black">Top Rated Picks</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="rounded-[2rem] border border-gray-200 p-8 shadow-xl hover:-translate-y-2 transition"
              >
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-2xl font-bold">{review.name}</h4>

                  <div className="bg-gradient-to-r from-cyan-400 to-pink-500 text-black font-bold px-4 py-2 rounded-full">
                    ★ {review.rating}
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed mb-8">
                  {review.description}
                </p>

                <button className="w-full bg-black text-white py-4 rounded-2xl font-bold hover:bg-gray-900 transition">
                  Read Full Review
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-8 py-24">
        <div className="rounded-[3rem] bg-gradient-to-r from-cyan-400 via-pink-500 to-orange-400 p-[1px]">
          <div className="bg-[#0f172a] rounded-[3rem] px-10 py-20 text-center">
            <h3 className="text-5xl font-black mb-6">
              Ready To Grow Your
              <span className="block text-cyan-400">Affiliate Brand?</span>
            </h3>

            <p className="text-white/70 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
              Build a modern lifestyle platform with affiliate reviews, blog content, and trending product recommendations.
            </p>

            <div className="flex flex-wrap justify-center gap-5">
              <button className="bg-gradient-to-r from-cyan-400 to-pink-500 text-black font-bold px-8 py-4 rounded-2xl hover:scale-105 transition">
                Start Exploring
              </button>

              <button className="border border-white/20 px-8 py-4 rounded-2xl hover:bg-white/10 transition">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-white/50 text-sm">
        © 2026 VivaLiving — Lifestyle Affiliate Website Template
      </footer>
    </div>
  );
}
