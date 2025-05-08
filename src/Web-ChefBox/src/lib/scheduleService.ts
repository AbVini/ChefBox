import { OperatingHour, SchedulesRequestPayload } from "@/pages/schedules/types/schedule";
import api from "./api";

const BASE_URL = "/chef"

export const scheduleService = {
    async updateSchedules(chefId: string, schedules: OperatingHour[], isOpen: boolean){
        const payload: SchedulesRequestPayload = { isOpen, operatingHours: schedules };
        const response = await api.put(`${BASE_URL}/update-schedule/${chefId}`, payload);
        return response.data
    }
};