import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { SchedulesTable } from "./schedules-table";
import { DayKey, daysOfWeek, MessageProps, ScheduleState } from "./types/schedule";
import { toast } from "sonner";
import { useAuthContext } from "@/context/AuthContext";
import { useChefSchedule } from "@/hooks/useChefSchedule";


const ErrorMessage = ({ message }: MessageProps) => (
  <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
    <p className="text-red-600 text-sm">{message}</p>
  </div>
);

export const SchedulesComponent = () => {
  const { user } = useAuthContext();

  const [schedules, setSchedules] = useState<ScheduleState>(() => {
    const emptySchedules = daysOfWeek.reduce((acc, day) => {
      acc[day] = { from: "", to: "" };
      return acc;
    }, {} as ScheduleState);
    return emptySchedules;
  });

  const { updateSchedule, isLoading, error } = useChefSchedule({
    chefId: user.id,
  });

  const handleChange = (day: DayKey, field: "from" | "to", value: string) => {
    setSchedules((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value,
      },
    }));
  };

  const handleSubmit = async () => {
    try {
      await updateSchedule(schedules, true);
      toast.success("Horários salvos com sucesso!", {
        description: "Os horários foram atualizados com sucesso.",
        duration: 3000,
      });
    } catch {
      toast.error("Erro ao salvar", {
        description: "Não foi possível salvar os horários. Tente novamente.",
        duration: 3000,
      });
    }
  };

  const hasAnySchedule = Object.values(schedules).some(
    (schedule) => schedule.from && schedule.to,
  );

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
          type="button"
          onClick={handleSubmit}
          disabled={isLoading || !hasAnySchedule}
          className="bg-[#D73035] hover:bg-[#D73035]/90 text-white h-10 px-8 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label={isLoading ? "Salvando horários..." : "Salvar horários"}
        >
          {isLoading ? "Salvando..." : "Salvar"}
        </Button>
      </div>
      {error && <ErrorMessage message={error} />}
    </div>
  );
};
