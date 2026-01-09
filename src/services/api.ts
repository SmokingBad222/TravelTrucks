import axios from "axios";

export const api = axios.create({
  baseURL: "https://66b1f8e71ca8ad33d4f5f63e.mockapi.io",
  timeout: 15000,
});

export type GetCampersParams = {
  page?: number;
  limit?: number;

  // filters
  location?: string;
  form?: string;

  // equipment (boolean-like)
  AC?: boolean;
  bathroom?: boolean;
  kitchen?: boolean;
  TV?: boolean;
  radio?: boolean;
  refrigerator?: boolean;
  microwave?: boolean;
  gas?: boolean;
  water?: boolean;

  // optional
  transmission?: string;
  engine?: string;
};

export async function getCampers(params?: GetCampersParams) {
  const res = await api.get("/campers", {
    params,
  });
  
  return Array.isArray(res.data) ? res.data : res.data?.items ?? [];
}

export async function getCamperById(id: string) {
  const res = await api.get(`/campers/${id}`);
  return res.data;
}
