import { Review } from "./review.model";

export interface Toy {
  id: number;
  name: string;
  description: string;
  type: string | { id?: number; name: string };      // ✅ može biti string ili objekat
  ageGroup: string | { id?: number; name: string };  // ✅ isto važi i za ageGroup
  targetGroup: string;                               // dečaci, devojčice, svi
  manufactureDate: string;
  price: number;
  imageUrl: string;
  status?: 'rezervisano' | 'pristiglo' | 'otkazano';
  rating?: number;
  reviews?: Review[];
  soldCount?: number;
  permalink: string;
}
