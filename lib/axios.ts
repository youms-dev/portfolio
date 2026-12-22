import { ApiErrorResponse } from "@/types/api";
import axios, { isAxiosError } from "axios";

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_ORIGIN_ALLOWED + "/api",
});

api.interceptors.response.use(
    (r) => r,
    (error) => {
        if (isAxiosError(error)) {
            return Promise.reject({
                data: error.response?.data ?? {
                    message: "",
                },
                status: error.response?.status ?? 500,
            } as ApiErrorResponse);
        }
        return Promise.reject({
            data: {
                message: "An error occurred!",
            },
            status: 500,
        } as ApiErrorResponse);
    }
)