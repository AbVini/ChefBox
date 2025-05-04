import { DayKey, ScheduleState, daysOfWeek, dayLabels } from "./types/schedule";

type Props = {
  data: ScheduleState;
  onChange: (day: DayKey, field: "from" | "to", value: string) => void;
};

export const SchedulesTable = ({ data, onChange }: Props) => {
  return (
    <div className="flex flex-col gap-6 mt-3 mx-15">
      {daysOfWeek.map((day) => (
        <div key={day} className="flex items-center gap-2">
          <div className="w-32 font-semibold text-[#888888]">
            {dayLabels[day]}
          </div>
          <div className="flex flex-nowrap items-center space-x-2">
            <div className="pr-3">
              <span className="text-gray-600 text-sm font-medium px-3">De</span>
              <input
                type="number"
                placeholder="HH:mm:ss"
                value={data[day].from}
                onChange={(e) => onChange(day, "from", e.target.value)}
                className="border rounded-lg px-2 py-3 w-32 bg-gray-100 placeholder-gray-400 text-sm border-none"
              />
            </div>
            <div>
              <span className="text-gray-600 text-sm font-medium px-3">
                Até
              </span>
              <input
                type="number"
                placeholder="HH:mm:ss"
                value={data[day].to}
                onChange={(e) => onChange(day, "to", e.target.value)}
                className="border rounded-lg px-2 py-3 w-32 bg-gray-100 placeholder-gray-400 text-sm border-none"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
