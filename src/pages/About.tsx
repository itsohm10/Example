import { useEffect, useState } from 'react';
import { 
  Shield, 
  Award, 
  Users, 
  Target, 
  CheckCircle,
  Calendar,
  Building,
  Wrench
} from 'lucide-react';
import heroImage from '@/assets/hero-about.jpg';

const About = () => {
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

  const values = [
    {
      icon: Shield,
      title: 'Safety Excellence',
      description: 'We prioritize safety above all else, ensuring every product meets the highest safety standards and regulations.',
    },
    {
      icon: Award,
      title: 'Quality Commitment',
      description: 'Our commitment to quality drives us to use only premium materials and maintain rigorous quality control processes.',
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'We build lasting relationships with our clients by understanding their needs and delivering tailored solutions.',
    },
    {
      icon: Target,
      title: 'Innovation Drive',
      description: 'Continuously improving our products and services through innovation and modern engineering practices.',
    },
  ];

  const timeline = [
    {
      year: '2009',
      title: 'Company Founded',
      description: 'Shree Ganesh Engineering was established with a vision to provide quality scaffolding solutions.',
    },
    {
      year: '2012',
      title: 'ISO Certification',
      description: 'Achieved ISO certification, reinforcing our commitment to quality and standardized processes.',
    },
    {
      year: '2016',
      title: 'Expansion Phase',
      description: 'Expanded our product range and manufacturing capabilities to serve larger construction projects.',
    },
    {
      year: '2020',
      title: 'Modern Facility',
      description: 'Established our current state-of-the-art facility in Vadodara, Gujarat.',
    },
    {
      year: '2024',
      title: 'Industry Leader',
      description: 'Now serving 500+ projects with a team of experienced professionals.',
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
              About Shree Ganesh Engineering
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto fade-in-up visible">
              Building the foundation of safe and reliable construction for over 15 years
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-background" id="story" data-section>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className={`text-center mb-16 fade-in-up ${
              visibleSections.includes('story') ? 'visible' : ''
            }`}>
              <h2 className="text-4xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div className={`space-y-6 fade-in-up ${
                visibleSections.includes('story') ? 'visible' : ''
              }`}>
                <h3 className="text-2xl font-semibold text-foreground">
                  Engineering Excellence Since 2009
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Founded with a vision to revolutionize the scaffolding industry, Shree Ganesh Engineering 
                  has grown from a small local business to a trusted name in construction support systems. 
                  Our journey began with a simple commitment: to provide the safest, most reliable 
                  scaffolding solutions in the market.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, we serve construction companies across Gujarat and beyond, delivering innovative 
                  products that meet international standards while maintaining the personal touch that 
                  sets us apart from larger corporations.
                </p>
              </div>

              <div className={`grid grid-cols-2 gap-6 fade-in-up ${
                visibleSections.includes('story') ? 'visible' : ''
              }`}>
                <div className="engineering-card text-center p-6">
                  <Calendar className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold text-2xl text-foreground">15+</h4>
                  <p className="text-muted-foreground">Years of Experience</p>
                </div>
                <div className="engineering-card text-center p-6">
                  <Building className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold text-2xl text-foreground">500+</h4>
                  <p className="text-muted-foreground">Completed Projects</p>
                </div>
                <div className="engineering-card text-center p-6">
                  <Users className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold text-2xl text-foreground">50+</h4>
                  <p className="text-muted-foreground">Expert Team Members</p>
                </div>
                <div className="engineering-card text-center p-6">
                  <Award className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold text-2xl text-foreground">ISO</h4>
                  <p className="text-muted-foreground">Certified Quality</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted" id="mission" data-section>
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className={`engineering-card p-8 fade-in-up ${
                visibleSections.includes('mission') ? 'visible' : ''
              }`}>
                <div className="icon-feature mb-6">
                  <Target size={32} />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To provide world-class scaffolding solutions that ensure the highest levels of safety, 
                  quality, and efficiency for construction projects of all scales. We are committed to 
                  supporting our clients' success through innovative products and exceptional service.
                </p>
              </div>

              <div className={`engineering-card p-8 fade-in-up ${
                visibleSections.includes('mission') ? 'visible' : ''
              }`}>
                <div className="icon-feature mb-6">
                  <Wrench size={32} />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the leading provider of scaffolding systems in India, recognized for our 
                  unwavering commitment to safety, innovation, and customer satisfaction. We envision 
                  a future where every construction site operates with the highest safety standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-background" id="values" data-section>
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 fade-in-up ${
            visibleSections.includes('values') ? 'visible' : ''
          }`}>
            <h2 className="text-4xl font-bold text-foreground mb-6">Our Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The principles that guide every decision we make and every product we deliver
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={value.title}
                className={`engineering-card text-center p-6 fade-in-up ${
                  visibleSections.includes('values') ? 'visible' : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="icon-feature mx-auto mb-4">
                  <value.icon size={32} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gradient-hero text-white" id="timeline" data-section>
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 fade-in-up ${
            visibleSections.includes('timeline') ? 'visible' : ''
          }`}>
            <h2 className="text-4xl font-bold mb-6">Our Journey</h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Milestones that shaped our growth and commitment to excellence
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div 
                  key={item.year}
                  className={`flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8 fade-in-up ${
                    visibleSections.includes('timeline') ? 'visible' : ''
                  }`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-brand-accent rounded-full flex items-center justify-center font-bold text-lg text-industrial-blue">
                      {item.year}
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-200 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;