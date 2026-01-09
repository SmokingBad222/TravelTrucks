export type Review = {
  reviewer_name: string;
  reviewer_rating: number; // 1..5
  comment: string;
};

export type Camper = {
  id: string;
  name: string;
  price: number;
  rating?: number;
  location?: string;

  description?: string;
  gallery?: string[];

  // equipment/features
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

  // vehicle details
  form?: string;
  length?: string;
  width?: string;
  height?: string;
  tank?: string;
  consumption?: string;

  reviews?: Review[];
};

export type Filters = {
  location: string;
  form: string; // body type (one)
  equipment: {
    AC: boolean;
    bathroom: boolean;
    kitchen: boolean;
    TV: boolean;
    radio: boolean;
    refrigerator: boolean;
    microwave: boolean;
    gas: boolean;
    water: boolean;
  };
};
