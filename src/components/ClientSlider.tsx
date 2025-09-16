import { useEffect, useState } from 'react';

interface Client {
  id: number;
  name: string;
  logo: string;
}

const ClientSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const clients: Client[] = [
    { id: 1, name: 'Adani Group', logo: 'ADANI' },
    { id: 2, name: 'L&T Construction', logo: 'L&T' },
    { id: 3, name: 'Tata Projects', logo: 'TATA' },
    { id: 4, name: 'Shapoorji Pallonji', logo: 'SP' },
    { id: 5, name: 'Godrej Properties', logo: 'GODREJ' },
    { id: 6, name: 'Mahindra Lifespace', logo: 'MAHINDRA' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % clients.length);
        setIsTransitioning(false);
      }, 150);
    }, 4000);

    return () => clearInterval(interval);
  }, [clients.length]);

  const getVisibleClients = () => {
    const visible = [];
    for (let i = -1; i <= 1; i++) {
      const index = (currentIndex + i + clients.length) % clients.length;
      visible.push({
        client: clients[index],
        position: i,
      });
    }
    return visible;
  };

  const handleDotClick = (index: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsTransitioning(false);
    }, 150);
  };

  return (
    <div className="relative overflow-hidden py-12">
      <div className="flex justify-center items-center">
        <div className="relative w-full max-w-6xl overflow-hidden">
          <div 
            className={`flex justify-center items-center space-x-12 transition-all duration-500 ease-in-out transform ${
              isTransitioning ? 'translate-x-8 opacity-80' : 'translate-x-0 opacity-100'
            }`}
          >
            {getVisibleClients().map(({ client, position }) => (
              <div
                key={`${client.id}-${position}`}
                className={`transition-all duration-500 ease-in-out transform ${
                  position === 0
                    ? 'opacity-100 scale-100 z-10'
                    : 'opacity-40 scale-80'
                } ${
                  position === -1 ? 'translate-x-4' : position === 1 ? '-translate-x-4' : ''
                }`}
              >
                <div className="engineering-card p-12 flex items-center justify-center h-48 w-72 bg-white border border-border shadow-lg">
                  <div className="text-center">
                    <div className="w-36 h-18 bg-gradient-to-r from-primary/20 to-accent/20 rounded flex items-center justify-center mb-4">
                      <span className="text-2xl font-bold text-foreground">{client.logo}</span>
                    </div>
                    <span className="text-base text-muted-foreground font-medium">{client.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Navigation dots */}
      <div className="flex justify-center mt-8 space-x-3">
        {clients.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-primary scale-125 shadow-lg'
                : 'bg-muted-foreground/30 hover:bg-muted-foreground/50 hover:scale-110'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ClientSlider;