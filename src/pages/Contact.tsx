import { useState, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import heroImage from '@/assets/hero-contact.jpg';
import PhoneCallModal from '@/components/PhoneCallModal';
import { useMobile } from '@/hooks/use-mobile';

const Contact = () => {
  const [visibleSections, setVisibleSections] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const isMobile = useMobile();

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const { name, email, phone, message } = formData;
    
    if (!name.trim()) {
      toast({
        title: "Name is required",
        description: "Please enter your full name",
        variant: "destructive",
      });
      return false;
    }
    
    if (!email.trim()) {
      toast({
        title: "Email is required",
        description: "Please enter your email address",
        variant: "destructive",
      });
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return false;
    }
    
    if (!phone.trim()) {
      toast({
        title: "Phone number is required",
        description: "Please enter your phone number",
        variant: "destructive",
      });
      return false;
    }
    
    if (!message.trim()) {
      toast({
        title: "Message is required",
        description: "Please enter your message",
        variant: "destructive",
      });
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
      
      setIsSubmitting(false);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Our Location',
      content: [
        'Nandanvan Complex, 21 to 26',
        'Below Vadsar Road, Nandanvan Society',
        'Suncity, Manjalpur',
        'Vadodara, Gujarat 390010'
      ],
    },
    {
      icon: Phone,
      title: 'Phone Numbers',
      content: [
        '+91 7984758151',
        '+91 6352168595'
      ],
    },
    {
      icon: Mail,
      title: 'Email Address',
      content: [
        'info@shreeganeshengineering.com',
        'sales@shreeganeshengineering.com'
      ],
    },
    {
      icon: Clock,
      title: 'Business Hours',
      content: [
        'Monday - Saturday: 9:00 AM - 6:00 PM',
        'Sunday: Closed',
        'Emergency: 24/7 Support'
      ],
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
              Contact Us
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto fade-in-up visible">
              Get in touch with our experts for consultations, quotes, and professional support
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-background" id="contact-main" data-section>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className={`fade-in-up ${
              visibleSections.includes('contact-main') ? 'visible' : ''
            }`}>
              <div className="engineering-card p-8">
                <h2 className="text-3xl font-bold text-foreground mb-6">Send us a Message</h2>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Tell us about your project requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Sending...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center space-x-2">
                        <Send size={18} />
                        <span>Send Message</span>
                      </div>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div className={`space-y-8 fade-in-up ${
              visibleSections.includes('contact-main') ? 'visible' : ''
            }`}>
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Get in Touch</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Ready to discuss your scaffolding needs? Our team of experts is here to help 
                  you find the perfect solution for your project.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div 
                    key={info.title}
                    className="engineering-card p-6"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="icon-feature">
                        <info.icon size={24} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">{info.title}</h3>
                        <div className="space-y-1">
                          {info.content.map((item, itemIndex) => (
                            <p key={itemIndex} className="text-muted-foreground">
                              {info.icon === Phone && itemIndex < 2 ? (
                                isMobile ? (
                                  <PhoneCallModal phoneNumber={item} displayNumber={item}>
                                    <button 
                                      className="text-primary font-medium hover:text-primary/80 transition-colors duration-300 underline decoration-primary/30 hover:decoration-primary/60"
                                      aria-label={`Call ${item}`}
                                    >
                                      📞 {item}
                                    </button>
                                  </PhoneCallModal>
                                ) : (
                                  <a 
                                    href={`tel:${item}`}
                                    className="text-primary font-medium hover:text-primary/80 transition-colors duration-300 underline decoration-primary/30 hover:decoration-primary/60"
                                    role="button"
                                    aria-label={`Call ${item}`}
                                  >
                                    📞 {item}
                                  </a>
                                )
                              ) : info.icon === Mail ? (
                                <a 
                                  href={`mailto:${item}`}
                                  className="hover:text-primary transition-colors duration-300"
                                >
                                  {item}
                                </a>
                              ) : (
                                item
                              )}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-muted" id="map" data-section>
        <div className="container mx-auto px-4">
          <div className={`text-center mb-12 fade-in-up ${
            visibleSections.includes('map') ? 'visible' : ''
          }`}>
            <h2 className="text-3xl font-bold text-foreground mb-4">Find Us</h2>
            <p className="text-muted-foreground">Visit our facility in Vadodara, Gujarat</p>
          </div>

          <div className={`engineering-card overflow-hidden fade-in-up ${
            visibleSections.includes('map') ? 'visible' : ''
          }`}>
            <div className="aspect-video bg-muted flex items-center justify-center">
              <div className="text-center space-y-4">
                <MapPin className="w-16 h-16 text-primary mx-auto" />
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Interactive Map</h3>
                  <p className="text-muted-foreground">
                    Google Maps integration would be embedded here
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Nandanvan Complex, Vadodara, Gujarat 390010
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact CTA */}
      <section className="py-20 bg-gradient-hero text-white" id="quick-contact" data-section>
        <div className="container mx-auto px-4">
          <div className={`text-center max-w-4xl mx-auto space-y-8 fade-in-up ${
            visibleSections.includes('quick-contact') ? 'visible' : ''
          }`}>
            <h2 className="text-4xl font-bold">Need Immediate Assistance?</h2>
            <p className="text-xl text-gray-200">
              Our experts are ready to help you with urgent requirements and emergency support
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              {isMobile ? (
                <PhoneCallModal phoneNumber="+917984758151" displayNumber="+91 7984758151">
                  <button 
                    className="flex items-center space-x-3 bg-brand-accent hover:bg-brand-accent-dark text-industrial-blue font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105"
                    aria-label="Call +91 7984758151"
                  >
                    <Phone size={24} />
                    <div>
                      <div>Call Now</div>
                      <div className="text-sm">+91 7984758151</div>
                    </div>
                  </button>
                </PhoneCallModal>
              ) : (
                <a 
                  href="tel:+917984758151"
                  className="flex items-center space-x-3 bg-brand-accent hover:bg-brand-accent-dark text-industrial-blue font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105"
                  role="button"
                  aria-label="Call +91 7984758151"
                >
                  <Phone size={24} />
                  <div>
                    <div>Call Now</div>
                    <div className="text-sm">+91 7984758151</div>
                  </div>
                </a>
              )}
              <a 
                href="mailto:info@shreeganeshengineering.com"
                className="flex items-center space-x-3 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105"
              >
                <Mail size={24} />
                <div>
                  <div>Email Us</div>
                  <div className="text-sm">Quick Response</div>
                </div>
              </a>
            </div>
            <p className="text-gray-300 text-sm">
              Emergency support available 24/7 • Free consultation • Fast quotes
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;