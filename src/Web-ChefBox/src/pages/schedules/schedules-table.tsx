import { DayKey, ScheduleState, daysOfWeek, dayLabels } from "./types/schedule";

type Props = {
  data: ScheduleState;
  onChange: (day: DayKey, field: "from" | "to", value: string) => void;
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
              <span className="text-gray-600 text-sm font-medium px-3">De</span>
              <input
                type="number"
                placeholder="HH:mm:ss"
                value={data[day].from}
                onChange={(e) => onChange(day, "from", e.target.value)}
                className="border rounded-lg px-2 py-3 w-full sm:w-32 bg-gray-100 placeholder-gray-400 text-sm border-none"
              />
            </div>
            <div className="w-full sm:w-auto">
              <span className="text-gray-600 text-sm font-medium px-3">
                Até
              </span>
              <input
                type="number"
                placeholder="HH:mm:ss"
                value={data[day].to}
                onChange={(e) => onChange(day, "to", e.target.value)}
                className="border rounded-lg px-2 py-3 w-full sm:w-32 bg-gray-100 placeholder-gray-400 text-sm border-none"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
