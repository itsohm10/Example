import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Clock, 
  Award, 
  Phone, 
  ArrowRight, 
  CheckCircle,
  Users,
  Building,
  Wrench
} from 'lucide-react';
import HeroSlider from '@/components/HeroSlider';
import ClientSlider from '@/components/ClientSlider';
import heroImage from '@/assets/hero-home.jpg';
import slide1 from '@/assets/slide1.jpg';
import slide2 from '@/assets/slide2.jpg';
import slide3 from '@/assets/slide3.jpg';
import productHFrame from '@/assets/product-hframe.jpg';
import productToeguard from '@/assets/product-toeguard.jpg';
import productCuplock from '@/assets/product-cuplock.jpg';
import productGiplank from '@/assets/product-giplank.jpg';

const Home = () => {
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

  const sliderImages = [
    { src: slide1, alt: 'Professional scaffolding construction site' },
    { src: slide2, alt: 'Modern H-frame scaffolding systems' },
    { src: slide3, alt: 'Safety equipment and scaffolding components' },
  ];

  const products = [
    {
      name: 'H-Frame Scaffolding',
      image: productHFrame,
      description: 'Durable H-frame systems for maximum structural support and safety.',
    },
    {
      name: 'Toe-guards',
      image: productToeguard,
      description: 'Essential safety barriers to prevent tools and materials from falling.',
    },
    {
      name: 'Cuplock Ledger',
      image: productCuplock,
      description: 'Quick-connect ledger systems for efficient scaffold assembly.',
    },
    {
      name: 'GI Plank',
      image: productGiplank,
      description: 'Galvanized iron planks providing secure walkways and platforms.',
    },
  ];

  const features = [
    {
      icon: Shield,
      title: 'Safety First',
      description: 'All products meet international safety standards',
    },
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'Premium materials and rigorous quality control',
    },
    {
      icon: Clock,
      title: 'Timely Delivery',
      description: 'On-time delivery to keep your projects on schedule',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Experienced professionals dedicated to your success',
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="hero-section min-h-screen flex items-center relative">
        <div className="hero-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Headlines, Subhead, Buttons */}
            <div className="space-y-8 fade-in-up visible">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-white">
                Building Excellence
                <span className="block text-brand-accent">with Precision</span>
              </h1>
              <p className="text-xl text-gray-200 leading-relaxed max-w-lg">
                Leading provider of high-quality scaffolding systems and engineering solutions. 
                Your trusted partner for safe, reliable construction support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products" className="btn-accent">
                  View Products <ArrowRight className="ml-2" size={20} />
                </Link>
                <Link to="/contact" className="btn-secondary">
                  Get Quote
                </Link>
              </div>
            </div>
            
            {/* Right: Autoplay Slider */}
            <div className="fade-in-up visible">
              <HeroSlider 
                images={sliderImages}
                autoplayInterval={4000}
                className="shadow-card-hover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-background" id="company-overview" data-section>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Company Story */}
            <div className={`space-y-8 fade-in-up ${
              visibleSections.includes('company-overview') ? 'visible' : ''
            }`}>
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-6">
                  15+ Years of Engineering Excellence
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Since our establishment, Shree Ganesh Engineering has been at the forefront of 
                  providing innovative scaffolding solutions across Gujarat. Our commitment to quality 
                  and safety has made us the trusted partner for major construction projects.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  From residential buildings to industrial complexes, we've supported projects of 
                  every scale with our comprehensive range of engineering solutions.
                </p>
              </div>
              <Link to="/about" className="btn-accent inline-flex">
                Learn Our Story <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>

            {/* Right: Achievement Stats */}
            <div className={`grid grid-cols-2 gap-8 fade-in-up ${
              visibleSections.includes('company-overview') ? 'visible' : ''
            }`} style={{ animationDelay: '200ms' }}>
              <div className="text-center space-y-3">
                <div className="text-4xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">Projects Completed</div>
              </div>
              <div className="text-center space-y-3">
                <div className="text-4xl font-bold text-accent">15+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">Years Experience</div>
              </div>
              <div className="text-center space-y-3">
                <div className="text-4xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">Happy Clients</div>
              </div>
              <div className="text-center space-y-3">
                <div className="text-4xl font-bold text-accent">100%</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">Safety Record</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-muted" id="products" data-section>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-bold text-foreground mb-6 fade-in-up ${
              visibleSections.includes('products') ? 'visible' : ''
            }`}>
              Our Featured Products
            </h2>
            <p className={`text-xl text-muted-foreground max-w-2xl mx-auto fade-in-up ${
              visibleSections.includes('products') ? 'visible' : ''
            }`}>
              Discover our comprehensive range of scaffolding solutions designed for safety and efficiency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => {
              const productId = product.name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/--+/g, '-').replace(/^-|-$/g, '');
              return (
                <Link 
                  key={product.name}
                  to={`/products#${productId}`}
                  className={`product-card fade-in-up block group cursor-pointer ${
                    visibleSections.includes('products') ? 'visible' : ''
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                <div className="overflow-hidden rounded-lg mb-4">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors duration-300">{product.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
                <div className="text-primary hover:text-primary-hover font-medium inline-flex items-center transition-colors duration-300">
                  Learn More <ArrowRight size={16} className="ml-1" />
                </div>
              </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background" id="features" data-section>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-bold text-foreground mb-6 fade-in-up ${
              visibleSections.includes('features') ? 'visible' : ''
            }`}>
              Why Industry Leaders Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className={`text-center space-y-4 fade-in-up ${
                  visibleSections.includes('features') ? 'visible' : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="icon-feature mx-auto">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Clients */}
      <section className="py-20 bg-muted" id="clients" data-section>
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 fade-in-up ${
            visibleSections.includes('clients') ? 'visible' : ''
          }`}>
            <h2 className="text-4xl font-bold text-foreground mb-6">Trusted by Industry Leaders</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Proud to partner with leading construction companies across Gujarat and beyond
            </p>
          </div>

          <div className={`fade-in-up ${
            visibleSections.includes('clients') ? 'visible' : ''
          }`}>
            <ClientSlider />
          </div>
        </div>
      </section>

      {/* Contact Teaser */}
      <section className="py-20 bg-gradient-hero text-white" id="contact-teaser" data-section>
        <div className="container mx-auto px-4 text-center">
          <div className={`max-w-4xl mx-auto space-y-8 fade-in-up ${
            visibleSections.includes('contact-teaser') ? 'visible' : ''
          }`}>
            <h2 className="text-4xl font-bold">Ready to Start Your Project?</h2>
            <p className="text-xl text-gray-200">
              Get in touch with our experts for a free consultation and quote
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <div className="flex items-center space-x-3">
  <Phone className="text-brand-accent" size={24} />
  <div>
    <a 
      href="tel:+917984758151" 
      className="font-semibold hover:text-brand-accent transition-colors"
    >
      +91 7984758151
    </a>
    <br />
    <a 
      href="tel:+916352168595" 
      className="text-gray-300 hover:text-brand-accent transition-colors"
    >
      +91 6352168595
    </a>
  </div>
</div>
              <Link to="/contact" className="btn-accent">
                Get Free Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;