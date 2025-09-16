import { useEffect, useState } from 'react';

interface Client {
  id: number;
  name: string;
  logo: string;
}

const ClientSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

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
      setCurrentIndex((prev) => (prev + 1) % clients.length);
    }, 3000);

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

  return (
    <div className="relative overflow-hidden py-12">
      <div className="flex justify-center items-center space-x-12">
        {getVisibleClients().map(({ client, position }) => (
          <div
            key={`${client.id}-${position}`}
            className={`transition-all duration-700 ease-in-out transform ${
              position === 0
                ? 'opacity-100 scale-100 z-10'
                : 'opacity-30 scale-75'
            }`}
          >
            <div className="engineering-card p-12 flex items-center justify-center h-48 w-72 bg-white border border-border">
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
      
      {/* Navigation dots */}
      <div className="flex justify-center mt-6 space-x-2">
        {clients.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-primary scale-125'
                : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ClientSlider;