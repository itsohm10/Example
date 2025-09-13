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

      {/* About Snapshot */}
      <section className="py-20 bg-background" id="about-snapshot" data-section>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-bold text-foreground mb-6 fade-in-up ${
              visibleSections.includes('about-snapshot') ? 'visible' : ''
            }`}>
              Why Choose Shree Ganesh Engineering
            </h2>
            <p className={`text-xl text-muted-foreground max-w-3xl mx-auto fade-in-up ${
              visibleSections.includes('about-snapshot') ? 'visible' : ''
            }`}>
              With over 15 years of experience in the engineering industry, we deliver 
              high-quality scaffolding solutions that prioritize safety, durability, and timely delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: Shield, title: 'Safety', color: 'safety-orange' },
              { icon: Award, title: 'Durability', color: 'primary' },
              { icon: Clock, title: 'On-time Delivery', color: 'success-green' },
            ].map((item, index) => (
              <div 
                key={item.title}
                className={`text-center space-y-4 fade-in-up ${
                  visibleSections.includes('about-snapshot') ? 'visible' : ''
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`icon-${item.color === 'safety-orange' ? 'safety' : 'feature'} mx-auto`}>
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground">
                  {item.title === 'Safety' && 'Uncompromising commitment to workplace safety'}
                  {item.title === 'Durability' && 'Built to withstand the toughest conditions'}
                  {item.title === 'On-time Delivery' && 'Reliable delivery to meet your deadlines'}
                </p>
              </div>
            ))}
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
            {products.map((product, index) => (
              <div 
                key={product.name}
                className={`product-card fade-in-up ${
                  visibleSections.includes('products') ? 'visible' : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="overflow-hidden rounded-lg mb-4">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
                <Link 
                  to="/products" 
                  className="text-primary hover:text-primary-hover font-medium inline-flex items-center transition-colors duration-300"
                >
                  Learn More <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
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

      {/* Contact Teaser */}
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

          <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 items-center fade-in-up ${
            visibleSections.includes('clients') ? 'visible' : ''
          }`}>
            {[1, 2, 3, 4].map((client, index) => (
              <div 
                key={client}
                className="engineering-card p-6 flex items-center justify-center h-24 opacity-70 hover:opacity-100 transition-opacity duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-center">
                  <div className="w-16 h-8 bg-muted-foreground/20 rounded flex items-center justify-center mb-2">
                    <span className="text-xs font-medium text-muted-foreground">LOGO {client}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">Client {client}</span>
                </div>
              </div>
            ))}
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
                  <div className="font-semibold">+91 7984758151</div>
                  <div className="text-gray-300">+91 6352168595</div>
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