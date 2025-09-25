import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Award, 
  Wrench, 
  CheckCircle,
  ArrowRight,
  Phone,
  Quote
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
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
      <section className="py-24 bg-background" id="products-grid" data-section>
        <div className="container mx-auto px-4">
          <div className={`text-center mb-20 fade-in-up ${
            visibleSections.includes('products-grid') ? 'visible' : ''
          }`}>
            <h2 className="text-4xl font-bold text-foreground mb-6">Our Product Range</h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Each product is engineered with precision and manufactured to the highest standards
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {products.map((product, index) => {
              const productId = product.name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/--+/g, '-').replace(/^-|-$/g, '');
              return (
                <Card 
                  key={product.name}
                  id={productId}
                  className={`group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-card fade-in-up ${
                    visibleSections.includes('products-grid') ? 'visible' : ''
                  }`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                {/* Product Image */}
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
                    <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
                  </div>
                </div>

                <CardContent className="p-8">
                  {/* Product Header */}
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                      {product.name}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                      <CheckCircle className="mr-2 text-primary" size={20} />
                      Key Features
                    </h4>
                    <div className="space-y-2">
                      {product.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-3">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></div>
                          <span className="text-muted-foreground text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Applications */}
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold text-foreground mb-3">Applications</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.applications.map((app, appIndex) => (
                        <span 
                          key={appIndex}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium border border-primary/20"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button asChild className="flex-1" size="lg">
                      <Link to="/contact">
                        <Quote className="mr-2 h-4 w-4" />
                        Get Quote
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="flex-1" size="lg">
                      <a href="tel:+917984758151">
                        <Phone className="mr-2 h-4 w-4" />
                        Call Now
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
              );
            })}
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
              <div className="flex items-center space-x-3 bg-white/10 rounded-lg px-6 py-4 backdrop-blur-sm border border-white/20">
                <Phone className="text-brand-accent" size={24} />
                <div>
                  <a href="tel:+917984758151" className="font-semibold hover:text-brand-accent transition-colors">
                    +91 7984758151
                  </a>
                  <div className="text-gray-300 text-sm">Quick Response</div>
                </div>
              </div>
              <Button asChild size="lg" className="bg-brand-accent hover:bg-brand-accent/90 text-white px-8">
                <Link to="/contact">
                  Request Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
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