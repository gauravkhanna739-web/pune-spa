import {useState} from 'react';
import {DayKey, POPULAR_TIMES} from '../data/spaData';

const DAYS: DayKey[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function getDefaultDay(): DayKey {
  const dayIndex = new Date().getDay();
  const map: Record<number, DayKey> = {
    0: 'Sun',
    1: 'Mon',
    2: 'Tue',
    3: 'Wed',
    4: 'Thu',
    5: 'Fri',
    6: 'Sat',
  };
  return map[dayIndex] ?? 'Fri';
}

interface PopularTimesChartProps {
  onSelectTimeWindow: (timeLabel: string) => void;
}

export function PopularTimesChart({onSelectTimeWindow}: PopularTimesChartProps) {
  const [selectedDay, setSelectedDay] = useState<DayKey>(getDefaultDay);
  const [focusedIndex, setFocusedIndex] = useState<number>(5);

  const slots = POPULAR_TIMES[selectedDay];
  const activeSlot = slots[focusedIndex] ?? slots[5];

  const getOccupancyLabel = (level: number) => {
    if (level >= 85) return 'Busy peak window';
    if (level >= 55) return 'Moderate flow';
    return 'Quiet · immediate suites';
  };

  return (
    <div className="bg-[#131210] border border-[#2B261D] p-6 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#2B261D]">
        <div>
          <p className="text-xs text-[#B6AD9C] tracking-wide mb-1.5">
            24-Hour Sanctuary Rhythm
          </p>
          <h3 className="font-display text-2xl md:text-3xl font-medium text-[#F4EFE6]">
            Popular Times &amp; Quiet Windows
          </h3>
        </div>
        <div
          role="tablist"
          aria-label="Day of week"
          className="flex items-center gap-1 p-1 bg-[#0A0A09] border border-[#2B261D] overflow-x-auto"
        >
          {DAYS.map((day) => {
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedDay(day)}
                className={`px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                  isSelected
                    ? 'bg-[#D4AF37] text-[#0A0A09]'
                    : 'text-[#B6AD9C] hover:text-[#F4EFE6]'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected hour readout */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 border-b border-[#2B261D]">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-base font-semibold text-[#F4EFE6] tabular-nums">
            {selectedDay} · {activeSlot.hourLabel}
          </span>
          <span className="text-sm text-[#B6AD9C]">
            {activeSlot.note ?? getOccupancyLabel(activeSlot.level)}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onSelectTimeWindow(activeSlot.hourLabel)}
          className="text-xs font-medium text-[#D4AF37] hover:text-[#E3C152] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
        >
          Reserve around {activeSlot.hourLabel}
        </button>
      </div>

      {/* Bar chart */}
      <div
        className="grid grid-cols-9 gap-2 sm:gap-3 items-end h-44 pt-8 pb-2"
        role="group"
        aria-label={`Hourly occupancy for ${selectedDay}`}
      >
        {slots.map((slot, idx) => {
          const isFocused = idx === focusedIndex;
          const isPeak = slot.hourLabel === '1 PM';
          return (
            <button
              key={slot.hourLabel}
              type="button"
              onClick={() => setFocusedIndex(idx)}
              aria-label={`${slot.hourLabel}: ${slot.level}% typical occupancy${slot.note ? `, ${slot.note}` : ''}`}
              className="group flex flex-col items-center justify-end h-full gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <div className="w-full flex-1 flex items-end justify-center">
                <div
                  style={{height: `${Math.max(slot.level, 10)}%`}}
                  className={`w-full max-w-[32px] transition-colors duration-150 ${
                    isFocused
                      ? 'bg-[#D4AF37]'
                      : isPeak
                        ? 'bg-[#D4AF37]/50 group-hover:bg-[#D4AF37]/75'
                        : 'bg-[#2B261D] group-hover:bg-[#4B412F]'
                  }`}
                />
              </div>
              <span
                className={`text-[11px] sm:text-xs tabular-nums whitespace-nowrap shrink-0 ${
                  isFocused ? 'font-semibold text-[#D4AF37]' : 'text-[#B6AD9C]'
                }`}
              >
                {slot.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-[#2B261D] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#B6AD9C]">
        <span>1 PM is usually as busy as it gets across the week.</span>
        <span>12 AM to 8 AM offers quietest walk-in suite access.</span>
      </div>
    </div>
  );
}
