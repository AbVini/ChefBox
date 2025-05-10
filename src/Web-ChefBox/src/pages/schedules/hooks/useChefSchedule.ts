import { useState } from "react";
import { scheduleService } from "@/lib/scheduleService";
import { dayToNumberMap, OperatingHour, ScheduleState } from "../types/schedule";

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
        .map(([day, { from, to }]) => ({
          dayOfWeek: dayToNumberMap[day as keyof typeof dayToNumberMap],
          openingTime: from,
          closingTime: to,
        }));

      return await scheduleService.updateSchedules(chefId, operatingHours, isOpen);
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
