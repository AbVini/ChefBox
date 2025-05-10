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
        .map(([day, { from, to }]) => {
          const dayKey = day as DayKey;

          const isValidTime = (t: string) => /^\d{2}:\d{2}$/.test(t);

          return {
            dayOfWeek: dayKey.charAt(0).toUpperCase() + dayKey.slice(1),
            openingTime: isValidTime(from) ? `${from}:00` : "00:00:00",
            closingTime: isValidTime(to) ? `${to}:00` : "00:00:00",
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
