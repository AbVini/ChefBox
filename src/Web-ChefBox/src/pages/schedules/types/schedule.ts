export const daysOfWeek = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ] as const;
  
  export type DayKey = typeof daysOfWeek[number];
  
  export const dayLabels: Record<DayKey, string> = {
    monday: "Segunda-feira",
    tuesday: "Terça-feira",
    wednesday: "Quarta-feira",
    thursday: "Quinta-feira",
    friday: "Sexta-feira",
    saturday: "Sábado",
    sunday: "Domingo",
  } as const;
  
  export const dayToNumberMap: Record<DayKey, number> = {
    monday: 1,
    tuesday: 2,
    wednesday: 3,
    thursday: 4,
    friday: 5,
    saturday: 6,
    sunday: 7,
  };
  
  export type ScheduleData = {
    from: string;
    to: string;
  };
  
  export type ScheduleState = Record<DayKey, ScheduleData>;
  
  export interface OperatingHour {
    dayOfWeek: number;
    openingTime: string;
    closingTime: string;
  }
  
  export interface SchedulesRequestPayload {
    isOpen: boolean;
    operatingHours: OperatingHour[];
  }
  
  export type MessageProps = {
    message: string;
  };