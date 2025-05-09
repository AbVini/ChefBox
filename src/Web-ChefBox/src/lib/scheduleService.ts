import { OperatingHour, SchedulesRequestPayload } from "@/pages/schedules/types/schedule";
import api from "./api";
import { AxiosError } from "axios";

const BASE_URL = "/chef"

interface ErrorResponse {
    message: string;
}

export const scheduleService = {
    async updateSchedules(chefId: string, schedules: OperatingHour[], isOpen: boolean) {
        try {
            const payload: SchedulesRequestPayload = { isOpen, operatingHours: schedules };
            const response = await api.put(`${BASE_URL}/update-schedule/${chefId}`, payload);
            return response.data;
        } catch (error) {
            const axiosError = error as AxiosError<ErrorResponse>;
            const errorMessage = axiosError.response?.data?.message || axiosError.message || "Erro ao atualizar horários";
            throw new Error(errorMessage);
        }
    }
};