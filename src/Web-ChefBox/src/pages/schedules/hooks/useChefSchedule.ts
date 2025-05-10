import { useState } from "react";
import { scheduleService } from "@/lib/scheduleService";
import { dayToNumberMap, OperatingHour, ScheduleState, DayKey } from "../types/schedule";

interface UseChefScheduleProps {
  chefId: string;
}

export const useChefSchedule = ({ chefId }: UseChefScheduleProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateSchedule = async (
    schedule: ScheduleState,
    isOpen: boolean
  ) => {
    setIsLoading(true);
    setError(null);
    try {
      const operatingHours: OperatingHour[] = Object.entries(schedule)
        .filter(([_, { from, to }]) => from && to)
        .map(([day, { from, to }]) => {
          const dayKey = day as DayKey;
          return {
            dayOfWeek: dayKey.charAt(0).toUpperCase() + dayKey.slice(1),
            openingTime: `${from}:00`,
            closingTime: `${to}:00`,
          };
        });

      await scheduleService.updateSchedules(chefId, operatingHours, isOpen);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao atualizar horário");
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    updateSchedule,
    isLoading,
    error,
  };
};
