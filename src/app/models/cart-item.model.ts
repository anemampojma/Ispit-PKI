import { Toy } from "./toy.model";

export interface CartItem {
    toy: Toy;
    status: 'rezervisano' | 'pristiglo' | 'otkazano';
    quantity: number;
}