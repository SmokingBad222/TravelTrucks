import axios from "axios";
import type { Camper, CampersListResponse, GetCampersParams } from "@/types/camper";

const api = axios.create({
  baseURL: "https://66b1f8e71ca8ad33d4f5f63e.mockapi.io",
  timeout: 15000,
});

export async function getCampers(params: GetCampersParams) {
  const { data } = await api.get<CampersListResponse>("/campers", { params });
  return data;
}

export async function getCamperById(id: string) {
  const { data } = await api.get<Camper>(`/campers/${id}`);
  return data;
}
