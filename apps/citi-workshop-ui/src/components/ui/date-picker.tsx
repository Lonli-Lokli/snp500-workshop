import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { Calendar, ChevronDown } from 'lucide-react';
import { Button } from './button';
import { useClickOutside } from '../../lib/hooks';

interface DatePickerProps {
  value: string;
  onChange: (date: string) => void;
  className?: string;
  placeholder?: string;
}

export function DatePicker({ value, onChange, className, placeholder = 'Select date' }: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<Date | undefined>(
    value ? new Date(value) : undefined
  );

  const containerRef = useClickOutside<HTMLDivElement>(() => {
    setIsOpen(false);
  });

  const handleSelect = (date: Date | undefined) => {
    setSelected(date);
    if (date) {
      onChange(format(date, 'yyyy-MM-dd'));
      setIsOpen(false);
    }
  };

  const formatDate = () => {
    if (selected) {
      return format(selected, 'MMM d, yyyy');
    }
    return placeholder;
  };

  const presetDates = [
    { label: 'Today', date: new Date() },
    { label: '1W Ago', date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    { label: '1M Ago', date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
    { label: '3M Ago', date: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) },
  ];

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full justify-between"
      >
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4" />
          <span className={selected ? '' : 'text-muted-foreground'}>{formatDate()}</span>
        </div>
        <ChevronDown className="h-4 w-4" />
      </Button>

      {isOpen && (
        <div className="absolute top-full left-0 z-50 mt-2 p-4 bg-background border rounded-lg shadow-lg min-w-max">
          <DayPicker
            mode="single"
            selected={selected}
            onSelect={handleSelect}
            showOutsideDays
            className="rdp"
          />
          <div className="flex justify-between mt-4 pt-4 border-t">
            <Button variant="outline" size="sm" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <div className="flex space-x-2">
              {presetDates.map((preset) => (
                <Button
                  key={preset.label}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSelect(preset.date)}
                >
                  {preset.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}