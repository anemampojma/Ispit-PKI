import { Review } from "./review.model";

export interface Toy {
  id: number;
  name: string;
  description: string;
  type: string | { id?: number; name: string };
  ageGroup: string | { id?: number; name: string };
  targetGroup: string;
  manufactureDate: string;
  price: number;
  imageUrl: string;
  permalink: string;
  status?: 'rezervisano' | 'pristiglo' | 'otkazano';
  rating?: number;
  reviews?: Review[];
  soldCount?: number;
}
