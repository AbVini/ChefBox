import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import { useAuthContext } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { scheduleService } from "@/lib/scheduleService";
import {
  DayKey,
  daysOfWeek,
  ScheduleState,
  backendDayToKeyMap,
  ScheduleData,
} from "./types/schedule";
import { useChefSchedule } from "./hooks/useChefSchedule";
import { SchedulesTable } from "./schedules-table";

const formatTimeFromBackend = (time: string): string => {
  return time.split(":").slice(0, 2).join(":");
};

export const SchedulesComponent = () => {
  const { user } = useAuthContext();

  const [schedules, setSchedules] = useState<ScheduleState>(() => {
    const emptySchedules = daysOfWeek.reduce((acc, day) => {
      acc[day] = { from: "", to: "" };
      return acc;
    }, {} as ScheduleState);
    return emptySchedules;
  });

  const { updateSchedule, isLoading } = useChefSchedule({
    chefId: user.id,
  });

  useEffect(() => {
    const loadSchedules = async () => {
      try {
        const operatingHours = await scheduleService.getSchedules(user.id);
        if (operatingHours?.length > 0) {
          const existingSchedules = { ...schedules };

          operatingHours.forEach((hour) => {
            const day = backendDayToKeyMap[hour.dayOfWeek];
            if (day) {
              const scheduleData: ScheduleData = {
                from: formatTimeFromBackend(hour.openingTime),
                to: formatTimeFromBackend(hour.closingTime),
              };
              existingSchedules[day] = scheduleData;
            }
          });

          setSchedules(existingSchedules);
        }
      } catch (error) {
        toast.error("Erro ao carregar horários", {
          description:
            "Não foi possível carregar os horários. Tente novamente.",
          duration: 3000,
        });
      }
    };

    loadSchedules();
  }, [user.id]);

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
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Não foi possível salvar os horários. Tente novamente.";
      toast.error("Erro ao salvar", {
        description: errorMessage,
        duration: 3000,
      });
    }
  };

  const hasAnySchedule = Object.values(schedules).some(
    (schedule) => schedule.from && schedule.to,
  );

  console.log(isLoading);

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
    </div>
  );
};
