import React from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Phone } from 'lucide-react';

interface PhoneCallModalProps {
  phoneNumber: string;
  displayNumber: string;
  children: React.ReactNode;
}

const PhoneCallModal = ({ phoneNumber, displayNumber, children }: PhoneCallModalProps) => {
  const [open, setOpen] = React.useState(false);

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm bg-gray-800 border-gray-700 rounded-xl">
        <div className="flex flex-col space-y-4 p-2">
          <Button 
            onClick={handleCall}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-medium flex items-center justify-center space-x-2"
          >
            <Phone className="h-5 w-5" />
            <span>Call {displayNumber}</span>
          </Button>
          
          <Button 
            variant="ghost"
            onClick={() => setOpen(false)}
            className="w-full text-blue-400 hover:text-blue-300 hover:bg-gray-700 py-4 rounded-xl text-lg font-medium"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PhoneCallModal;