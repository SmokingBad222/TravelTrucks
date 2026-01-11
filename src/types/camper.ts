export type Review = {
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
};

export type GalleryItem = string | { original?: string; url?: string; thumb?: string };

export type Camper = {
  id: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  description: string;
  gallery: GalleryItem[];
  transmission?: string;
  engine?: string;
  AC?: boolean;
  bathroom?: boolean;
  kitchen?: boolean;
  TV?: boolean;
  radio?: boolean;
  refrigerator?: boolean;
  microwave?: boolean;
  gas?: boolean;
  water?: boolean;
  form?: string;
  length?: string;
  width?: string;
  height?: string;
  tank?: string;
  consumption?: string;
  reviews?: Review[];
};

export type CampersListResponse = {
  total: number;
  items: Camper[];
};

export type GetCampersParams = {
  page?: number;
  limit?: number;
  location?: string;
  form?: "" | "Van" | "Fully Integrated" | "Alcove";
  transmission?: string;
  engine?: string;
  AC?: boolean;
  bathroom?: boolean;
  kitchen?: boolean;
  TV?: boolean;
  radio?: boolean;
  refrigerator?: boolean;
  microwave?: boolean;
  gas?: boolean;
  water?: boolean;
} & Partial<Record<EquipmentKey, boolean>>;;

export type EquipmentKey =
  | "AC"
  | "kitchen"
  | "bathroom"
  | "TV"
  | "radio"
  | "refrigerator"
  | "microwave"
  | "gas"
  | "water";

