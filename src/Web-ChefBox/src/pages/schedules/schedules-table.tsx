import React from "react";
import { DayKey, ScheduleState, daysOfWeek, dayLabels } from "./types/schedule";

type Props = {
  data: ScheduleState;
  onChange: (day: DayKey, field: "from" | "to", value: string) => void;
};

type TimeInputProps = {
  value: string;
  onChange: (value: string) => void;
  label: string;
};

const TimeInput = ({ value, onChange, label }: TimeInputProps) => {
  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value.replace(/\D/g, "");

    if (input.length > 4) {
      input = input.slice(0, 4);
    }

    let formattedTime = input;
    if (input.length > 2) {
      formattedTime = `${input.slice(0, 2)}:${input.slice(2)}`;
    }

    const [hours, minutes] = formattedTime.split(":");
    if (hours && parseInt(hours) > 23) {
      formattedTime = `23:${minutes || ""}`;
    }
    if (minutes && parseInt(minutes) > 59) {
      formattedTime = `${hours}:59`;
    }

    onChange(formattedTime);
  };

  return (
    <div className="w-full sm:w-auto">
      <span className="text-gray-600 text-sm font-medium px-3">{label}</span>
      <input
        type="text"
        placeholder="HH:mm"
        value={value}
        onChange={handleTimeChange}
        maxLength={5}
        className="border rounded-lg px-2 py-3 w-full sm:w-32 bg-gray-100 placeholder-gray-400 text-sm border-none"
        aria-label={`Horário ${label.toLowerCase()}`}
      />
    </div>
  );
};

export const SchedulesTable = ({ data, onChange }: Props) => {
  return (
    <div className="flex flex-col gap-6 mt-3 mx-15">
      {daysOfWeek.map((day) => (
        <div
          key={day}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-2"
        >
          <div className="w-full sm:w-32 font-semibold text-[#888888]">
            {dayLabels[day]}
          </div>
          <div className="flex flex-col sm:flex-row flex-nowrap items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 w-full">
            <div className="pr-0 sm:pr-3 w-full sm:w-auto">
              <TimeInput
                value={data[day].from}
                onChange={(value) => onChange(day, "from", value)}
                label="De"
              />
            </div>
            <TimeInput
              value={data[day].to}
              onChange={(value) => onChange(day, "to", value)}
              label="Até"
            />
          </div>
        </div>
      ))}
    </div>
  );
};
