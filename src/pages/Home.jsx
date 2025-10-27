import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Headphones, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import ProductCard from '../components/ProductCard';
import { getFeaturedProducts } from '../data/products';
import heroImage from '../assets/hero-furniture.jpg';

const Home = () => {
  const featuredProducts = getFeaturedProducts();

  const categories = [
    {
      name: 'Furniture',
      description: 'Premium quality furniture for your home',
      path: '/furniture',
      icon: '🛋️',
    },
    {
      name: 'Electronics',
      description: 'Latest electronics and appliances',
      path: '/electronics',
      icon: '📺',
    },
    {
      name: 'Plumbing',
      description: 'Complete plumbing solutions',
      path: '/plumbers',
      icon: '🔧',
    },
  ];

  const features = [
    {
      icon: Truck,
      title: 'Free Delivery',
      description: 'On orders above ₹50,000',
    },
    {
      icon: Shield,
      title: 'Quality Assured',
      description: 'Certified products only',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Always here to help',
    },
    {
      icon: Award,
      title: 'Best Prices',
      description: 'Guaranteed lowest prices',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Zion Emporium"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
        </div>
        
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Transform Your Space with
              <span className="text-primary block mt-2">Zion Emporium</span>
            </h1>
            <p className="text-xl mb-8 text-muted-foreground">
              Discover premium furniture, cutting-edge electronics, and quality plumbing supplies.
              Serving Palani with excellence since 2010.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="text-lg">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg">
                View Categories
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                  <feature.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Shop by Category</h2>
            <p className="text-xl text-muted-foreground">
              Explore our wide range of quality products
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={category.path}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl bg-secondary p-8 h-64 flex flex-col justify-end transition-all duration-300 hover:shadow-xl border border-border hover:border-primary animate-scale-in">
                  <div className="absolute top-8 right-8 text-6xl opacity-20 group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center text-primary font-semibold">
                    Explore
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-xl text-muted-foreground">
              Our best-selling and highest-rated items
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="animate-fade-in">
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline">
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Why Choose Zion Emporium?
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Established in 2010, Zion Emporium has been serving the people of Palani
                and surrounding areas with quality products and exceptional service.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="bg-primary text-primary-foreground rounded-full p-1 mt-1">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Trusted Quality</h3>
                    <p className="text-muted-foreground">Only certified and tested products</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-primary text-primary-foreground rounded-full p-1 mt-1">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Expert Guidance</h3>
                    <p className="text-muted-foreground">Our team helps you make the right choice</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-primary text-primary-foreground rounded-full p-1 mt-1">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">After-Sales Support</h3>
                    <p className="text-muted-foreground">Complete warranty and service assistance</p>
                  </div>
                </li>
              </ul>
              <Link to="/about">
                <Button size="lg">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary text-primary-foreground rounded-2xl p-8 text-center">
                <div className="text-5xl font-bold mb-2">14+</div>
                <div className="text-lg">Years of Service</div>
              </div>
              <div className="bg-accent text-accent-foreground rounded-2xl p-8 text-center">
                <div className="text-5xl font-bold mb-2">5000+</div>
                <div className="text-lg">Happy Customers</div>
              </div>
              <div className="bg-accent text-accent-foreground rounded-2xl p-8 text-center">
                <div className="text-5xl font-bold mb-2">500+</div>
                <div className="text-lg">Products</div>
              </div>
              <div className="bg-primary text-primary-foreground rounded-2xl p-8 text-center">
                <div className="text-5xl font-bold mb-2">100%</div>
                <div className="text-lg">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Visit our showroom or shop online today!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" variant="secondary">
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Browse Catalog
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
