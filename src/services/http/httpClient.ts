import { request } from "@/services/http/request";

export const httpClient = {
  get: <T>(url: string) => request<T>(url),
};
