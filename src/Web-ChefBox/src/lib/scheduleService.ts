import api from "./api";
import { OperatingHour, SchedulesRequestPayload } from "@/pages/schedules/types/schedule";

const BASE_URL = "/chef";

export const scheduleService = {
    async getSchedules(): Promise<OperatingHour[]> {
        const response = await api.get<OperatingHour[]>(`${BASE_URL}/operating-hours`);
        return response.data;
    },

    async updateSchedules(chefId: string, schedules: OperatingHour[], isOpen: boolean): Promise<void> {
        const payload: SchedulesRequestPayload = { isOpen, operatingHours: schedules };
        await api.put(`${BASE_URL}/update-schedule/${chefId}`, payload);
    }
};