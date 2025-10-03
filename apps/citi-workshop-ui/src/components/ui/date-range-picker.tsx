import { useState } from 'react';
import { DayPicker, DateRange } from 'react-day-picker';
import { format } from 'date-fns';
import { Calendar, ChevronDown } from 'lucide-react';
import { Button } from './button';
import { useClickOutside, useMediaQuery } from '../../lib/hooks';

interface DateRangePickerProps {
  value: { from: string; to: string };
  onChange: (range: { from: string; to: string }) => void;
  className?: string;
}

export function DateRangePicker({ value, onChange, className }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<DateRange | undefined>({
    from: new Date(value.from),
    to: new Date(value.to),
  });
  
  const isMobile = useMediaQuery('(max-width: 639px)');

  const containerRef = useClickOutside<HTMLDivElement>(() => {
    setIsOpen(false);
  });

  const handleSelect = (range: DateRange | undefined) => {
    setSelected(range);
    // Don't close automatically - wait for Apply button
  };

  const handleApply = () => {
    if (selected?.from && selected?.to) {
      onChange({
        from: format(selected.from, 'yyyy-MM-dd'),
        to: format(selected.to, 'yyyy-MM-dd'),
      });
    }
    setIsOpen(false);
  };

  const handleCancel = () => {
    // Reset to original values
    setSelected({
      from: new Date(value.from),
      to: new Date(value.to),
    });
    setIsOpen(false);
  };

  const formatDateRange = () => {
    if (selected?.from) {
      if (selected?.to) {
        return `${format(selected.from, 'MMM d')} - ${format(selected.to, 'MMM d, yyyy')}`;
      }
      return format(selected.from, 'MMM d, yyyy');
    }
    return 'Select date range';
  };

  const presetRanges = [
    { label: '7D', days: 7 },
    { label: '30D', days: 30 },
    { label: '90D', days: 90 },
    { label: '1Y', days: 365 },
  ];

  const handlePreset = (days: number) => {
    const to = new Date();
    const from = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    setSelected({ from, to });
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full justify-between"
      >
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4" />
          <span>{formatDateRange()}</span>
        </div>
        <ChevronDown className="h-4 w-4" />
      </Button>

      {isOpen && (
        <div className="absolute top-full left-0 z-50 mt-2 p-4 bg-background border rounded-lg shadow-lg w-full sm:w-auto sm:min-w-max max-w-screen-sm">
          <DayPicker
            mode="range"
            selected={selected}
            onSelect={handleSelect}
            numberOfMonths={isMobile ? 1 : 2}
            showOutsideDays
            className="rdp"
          />
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-4 pt-4 border-t space-y-3 sm:space-y-0">
            <div className="flex flex-wrap gap-2">
              {presetRanges.map((preset) => (
                <Button
                  key={preset.label}
                  variant="ghost"
                  size="sm"
                  onClick={() => handlePreset(preset.days)}
                  className="flex-1 sm:flex-none"
                >
                  {preset.label}
                </Button>
              ))}
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={handleCancel} className="flex-1 sm:flex-none">
                Cancel
              </Button>
              <Button 
                size="sm" 
                onClick={handleApply}
                disabled={!selected?.from || !selected?.to}
                className="flex-1 sm:flex-none"
              >
                Apply
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}