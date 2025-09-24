import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Award, 
  Wrench, 
  CheckCircle,
  ArrowRight,
  Phone
} from 'lucide-react';
import heroImage from '@/assets/hero-products.jpg';
import productHFrame from '@/assets/product-hframe.jpg';
import productToeguard from '@/assets/product-toeguard.jpg';
import productCuplock from '@/assets/product-cuplock.jpg';
import productGiplank from '@/assets/product-giplank.jpg';

const Products = () => {
  const [visibleSections, setVisibleSections] = useState<string[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => [...prev, entry.target.id]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('[data-section]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const products = [
    {
      name: 'H-Frame Scaffolding',
      image: productHFrame,
      description: 'Heavy-duty H-frame scaffolding systems designed for maximum structural support and stability. Perfect for high-rise construction and industrial applications.',
      features: [
        'High load-bearing capacity',
        'Corrosion-resistant coating',
        'Easy assembly and disassembly',
        'Complies with international standards'
      ],
      applications: ['High-rise buildings', 'Industrial structures', 'Bridge construction'],
    },
    {
      name: 'Toe-guards',
      image: productToeguard,
      description: 'Essential safety barriers designed to prevent tools, materials, and debris from falling from scaffolding platforms, ensuring workplace safety.',
      features: [
        'Robust steel construction',
        'Quick-fit design',
        'Weather-resistant finish',
        'Meets safety regulations'
      ],
      applications: ['Construction sites', 'Maintenance work', 'Industrial platforms'],
    },
    {
      name: 'Cuplock Ledger',
      image: productCuplock,
      description: 'Advanced cuplock ledger systems offering quick-connect functionality for efficient scaffold assembly and superior structural integrity.',
      features: [
        'Self-locking mechanism',
        'High strength steel',
        'Versatile configuration',
        'Minimal maintenance required'
      ],
      applications: ['Commercial buildings', 'Infrastructure projects', 'Renovation work'],
    },
    {
      name: 'GI Plank',
      image: productGiplank,
      description: 'Premium galvanized iron planks providing secure, non-slip walkways and working platforms with excellent durability and safety features.',
      features: [
        'Anti-slip surface',
        'Galvanized coating',
        'Lightweight yet strong',
        'Long service life'
      ],
      applications: ['Walkways', 'Working platforms', 'Access routes'],
    },
  ];

  const qualityFeatures = [
    {
      icon: Shield,
      title: 'Safety Certified',
      description: 'All products meet international safety standards and regulations',
    },
    {
      icon: Award,
      title: 'Quality Materials',
      description: 'Made from premium grade steel with superior finishing',
    },
    {
      icon: Wrench,
      title: 'Easy Installation',
      description: 'Designed for quick assembly and disassembly',
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section 
        className="hero-section h-96 flex items-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(81, 97, 206, 0.8), rgba(61, 77, 184, 0.8)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="hero-content">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6 fade-in-up visible">
              Our Products
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto fade-in-up visible">
              Comprehensive range of high-quality scaffolding solutions engineered for safety and performance
            </p>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-20 bg-background" id="products-grid" data-section>
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 fade-in-up ${
            visibleSections.includes('products-grid') ? 'visible' : ''
          }`}>
            <h2 className="text-4xl font-bold text-foreground mb-6">Our Product Range</h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Each product is engineered with precision and manufactured to the highest standards
            </p>
          </div>

          <div className="space-y-16">
            {products.map((product, index) => (
              <div 
                key={product.name}
                className={`engineering-card p-8 hover:shadow-xl transition-all duration-500 fade-in-up ${
                  visibleSections.includes('products-grid') ? 'visible' : ''
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'lg:grid-cols-2' : ''
                }`}>
                  {/* Product Image */}
                  <div className={`${index % 2 === 1 ? 'lg:order-2' : ''} relative group`}>
                    <div className="overflow-hidden rounded-lg shadow-lg">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>

                  {/* Product Content */}
                  <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="space-y-4">
                      <h3 className="text-3xl font-bold text-foreground leading-tight">{product.name}</h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Features */}
                    <div className="bg-muted/50 rounded-lg p-6">
                      <h4 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                        <CheckCircle className="mr-2 text-success-green" size={22} />
                        Key Features
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {product.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-muted-foreground text-sm leading-relaxed">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Applications */}
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-3">Perfect For</h4>
                      <div className="flex flex-wrap gap-2">
                        {product.applications.map((app, appIndex) => (
                          <span 
                            key={appIndex}
                            className="px-4 py-2 bg-gradient-to-r from-primary/10 to-primary/5 text-primary rounded-full text-sm font-medium border border-primary/20 hover:border-primary/40 transition-colors"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border">
                      <Link to="/contact" className="btn-primary flex-1 text-center">
                        Get Quote <ArrowRight className="ml-2" size={18} />
                      </Link>
                      <a href="tel:+917984758151" className="btn-secondary flex-1 text-center">
                        <Phone className="mr-2" size={18} />
                        Call Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Features */}
      <section className="py-20 bg-muted" id="quality" data-section>
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 fade-in-up ${
            visibleSections.includes('quality') ? 'visible' : ''
          }`}>
            <h2 className="text-4xl font-bold text-foreground mb-6">Why Choose Our Products</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Every product is backed by our commitment to quality, safety, and performance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {qualityFeatures.map((feature, index) => (
              <div 
                key={feature.title}
                className={`engineering-card text-center p-8 fade-in-up ${
                  visibleSections.includes('quality') ? 'visible' : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="icon-feature mx-auto mb-6">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white" id="product-cta" data-section>
        <div className="container mx-auto px-4">
          <div className={`text-center max-w-4xl mx-auto space-y-8 fade-in-up ${
            visibleSections.includes('product-cta') ? 'visible' : ''
          }`}>
            <h2 className="text-4xl font-bold">Ready to Enhance Your Project Safety?</h2>
            <p className="text-xl text-gray-200">
              Contact our experts to discuss your scaffolding requirements and get a customized solution
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <div className="flex items-center space-x-3 bg-white/10 rounded-lg px-6 py-4">
                <Phone className="text-brand-accent" size={24} />
                <div>
                  <div className="font-semibold">+91 7984758151</div>
                  <div className="text-gray-300 text-sm">Quick Response</div>
                </div>
              </div>
              <Link to="/contact" className="btn-accent">
                Request Quote
              </Link>
            </div>
            <p className="text-gray-300 text-sm">
              Free consultation • Custom solutions • Competitive pricing
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;