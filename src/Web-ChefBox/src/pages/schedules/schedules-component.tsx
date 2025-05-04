import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SchedulesTable } from "./schedules-table";
import { DayKey, daysOfWeek, ScheduleState } from "./types/schedule";

const defaultSchedule: ScheduleState = daysOfWeek.reduce((acc, day) => {
  acc[day] = { from: "", to: "" };
  return acc;
}, {} as ScheduleState);

export const SchedulesComponent = () => {
  const [schedules, setSchedules] = useState<ScheduleState>(defaultSchedule);

  const handleChange = (day: DayKey, field: "from" | "to", value: string) => {
    setSchedules((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value,
      },
    }));
  };

  return (
    <div className="m-12">
      <div className="h-full bg-white p-4 rounded-lg shadow-md border border-[var(--color-border-gray)]">
        <div className="p-5">
          <h2 className="text-xl text-[#3c3f42] font-semibold mb-4">
            Horário de Funcionamento diário
          </h2>
        </div>
        <SchedulesTable data={schedules} onChange={handleChange} />
      </div>
      <div className="flex justify-end mt-6">
        <Button
          type="submit"
          className="bg-[#D73035] hover:bg-[#D73035]/90 text-white h-10 px-8 text-sm"
        >
          Salvar
        </Button>
      </div>
    </div>
  );
};
