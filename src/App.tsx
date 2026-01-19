import React, { useState, useEffect } from 'react'
import { ShoppingBag, Search, User, Heart, Menu, X, ChevronRight, Star, TrendingUp, Sparkles, ArrowRight } from 'lucide-react'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'new', name: 'New Arrivals' },
    { id: 'trending', name: 'Trending' },
    { id: 'sale', name: 'Sale' },
  ]

  const products = [
    {
      id: 1,
      name: 'Minimalist Watch',
      price: 299,
      originalPrice: 399,
      image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'trending',
      rating: 4.8,
      reviews: 124
    },
    {
      id: 2,
      name: 'Leather Backpack',
      price: 189,
      image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'new',
      rating: 4.9,
      reviews: 89
    },
    {
      id: 3,
      name: 'Wireless Headphones',
      price: 249,
      originalPrice: 349,
      image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'sale',
      rating: 4.7,
      reviews: 256
    },
    {
      id: 4,
      name: 'Designer Sunglasses',
      price: 159,
      image: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'trending',
      rating: 4.6,
      reviews: 178
    },
    {
      id: 5,
      name: 'Premium Sneakers',
      price: 179,
      image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'new',
      rating: 4.9,
      reviews: 342
    },
    {
      id: 6,
      name: 'Ceramic Vase',
      price: 89,
      originalPrice: 129,
      image: 'https://images.pexels.com/photos/1030945/pexels-photo-1030945.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'sale',
      rating: 4.5,
      reviews: 67
    },
    {
      id: 7,
      name: 'Smart Watch Pro',
      price: 399,
      image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'new',
      rating: 4.8,
      reviews: 445
    },
    {
      id: 8,
      name: 'Canvas Tote Bag',
      price: 49,
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'trending',
      rating: 4.7,
      reviews: 203
    },
  ]

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory)

  return (
    <div className="min-h-screen bg-background text-text">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-background/95 backdrop-blur-xl border-b border-border shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2 group cursor-pointer">
              <div className="relative">
                <Sparkles className="w-8 h-8 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                LUXE
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-text hover:text-primary transition-colors duration-300 font-medium">New</a>
              <a href="#" className="text-text hover:text-primary transition-colors duration-300 font-medium">Collections</a>
              <a href="#" className="text-text hover:text-primary transition-colors duration-300 font-medium">About</a>
              <a href="#" className="text-text hover:text-primary transition-colors duration-300 font-medium">Contact</a>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-surface rounded-full transition-all duration-300 hover:scale-110">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-surface rounded-full transition-all duration-300 hover:scale-110">
                <User className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-surface rounded-full transition-all duration-300 hover:scale-110 relative">
                <Heart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full text-xs flex items-center justify-center text-background font-bold">
                  3
                </span>
              </button>
              <button className="p-2 hover:bg-surface rounded-full transition-all duration-300 hover:scale-110 relative">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full text-xs flex items-center justify-center text-background font-bold">
                  2
                </span>
              </button>
              <button 
                className="md:hidden p-2 hover:bg-surface rounded-full transition-all duration-300"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-4 py-6 space-y-4 bg-surface/50 backdrop-blur-xl border-t border-border">
            <a href="#" className="block text-text hover:text-primary transition-colors duration-300 font-medium">New</a>
            <a href="#" className="block text-text hover:text-primary transition-colors duration-300 font-medium">Collections</a>
            <a href="#" className="block text-text hover:text-primary transition-colors duration-300 font-medium">About</a>
            <a href="#" className="block text-text hover:text-primary transition-colors duration-300 font-medium">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-surface/50 backdrop-blur-sm rounded-full border border-border">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span className="text-sm text-textSecondary">New Collection 2026</span>
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight">
                <span className="block text-text">Elevate Your</span>
                <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient">
                  Lifestyle
                </span>
              </h1>
              
              <p className="text-xl text-textSecondary max-w-xl leading-relaxed">
                Discover curated collections of premium products that blend timeless elegance with modern innovation. Every piece tells a story.
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="group px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-2xl text-background font-semibold hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105 flex items-center space-x-2">
                  <span>Shop Now</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
                <button className="px-8 py-4 bg-surface/50 backdrop-blur-sm rounded-2xl text-text font-semibold border border-border hover:border-primary transition-all duration-300 hover:scale-105">
                  Explore Collections
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8">
                <div>
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-sm text-textSecondary">Products</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-secondary">50K+</div>
                  <div className="text-sm text-textSecondary">Happy Customers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent">4.9★</div>
                  <div className="text-sm text-textSecondary">Rating</div>
                </div>
              </div>
            </div>

            {/* Right Content - Featured Product */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
              <div className="relative bg-surface/30 backdrop-blur-xl rounded-3xl p-8 border border-border hover:border-primary/50 transition-all duration-500">
                <div className="aspect-square rounded-2xl overflow-hidden mb-6">
                  <img 
                    src="https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                    alt="Featured Product"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold">Signature Collection</h3>
                    <Heart className="w-6 h-6 text-textSecondary hover:text-accent hover:fill-accent transition-all duration-300 cursor-pointer" />
                  </div>
                  <p className="text-textSecondary">Timeless elegance meets modern craftsmanship</p>
                  <div className="flex items-center justify-between pt-4">
                    <div className="text-3xl font-bold text-primary">$299</div>
                    <button className="px-6 py-3 bg-primary rounded-xl text-background font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-6 h-6 text-textSecondary rotate-90" />
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-surface/20">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Featured Products
              </span>
            </h2>
            <p className="text-xl text-textSecondary max-w-2xl mx-auto">
              Handpicked selections that define luxury and style
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-primary to-secondary text-background shadow-lg shadow-primary/30 scale-105'
                    : 'bg-surface/50 text-textSecondary hover:text-text hover:bg-surface border border-border hover:border-primary/50'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="group relative bg-surface/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Product Image */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {product.originalPrice && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-accent rounded-full text-background text-sm font-bold">
                      SALE
                    </div>
                  )}
                  <button className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110">
                    <Heart className="w-5 h-5 hover:text-accent hover:fill-accent transition-colors duration-300" />
                  </button>
                </div>

                {/* Product Info */}
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-bold text-text group-hover:text-primary transition-colors duration-300">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-accent fill-accent'
                              : 'text-border'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-textSecondary">
                      ({product.reviews})
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="space-y-1">
                      <div className="text-2xl font-bold text-primary">
                        ${product.price}
                      </div>
                      {product.originalPrice && (
                        <div className="text-sm text-textSecondary line-through">
                          ${product.originalPrice}
                        </div>
                      )}
                    </div>
                    <button className="p-3 bg-primary rounded-xl text-background hover:bg-primary/90 transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100">
                      <ShoppingBag className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20"></div>
        <div className="absolute inset-0 backdrop-blur-3xl"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-5xl md:text-6xl font-bold">
            <span className="block text-text mb-2">Join Our Community</span>
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Get 20% Off First Order
            </span>
          </h2>
          
          <p className="text-xl text-textSecondary max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about new arrivals, exclusive deals, and special offers.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-6 py-4 bg-surface/50 backdrop-blur-sm rounded-xl border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 text-text"
            />
            <button className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-xl text-background font-semibold hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105 whitespace-nowrap">
              Subscribe Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface/50 backdrop-blur-xl border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-6 h-6 text-primary" />
                <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  LUXE
                </span>
              </div>
              <p className="text-textSecondary text-sm">
                Elevating lifestyles through curated luxury products since 2026.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-text mb-4">Shop</h4>
              <ul className="space-y-2 text-textSecondary text-sm">
                <li><a href="#" className="hover:text-primary transition-colors duration-300">New Arrivals</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300">Best Sellers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300">Sale</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300">Collections</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-text mb-4">Support</h4>
              <ul className="space-y-2 text-textSecondary text-sm">
                <li><a href="#" className="hover:text-primary transition-colors duration-300">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300">Shipping Info</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300">Returns</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-text mb-4">Company</h4>
              <ul className="space-y-2 text-textSecondary text-sm">
                <li><a href="#" className="hover:text-primary transition-colors duration-300">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center text-textSecondary text-sm">
            <p>© 2026 LUXE. All rights reserved. Crafted with passion.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
