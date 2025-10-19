import { Toy } from './toy.model';

export enum ToyStatus {
  Rezervisano = 'rezervisano',
  Pristiglo = 'pristiglo',
  Otkazano = 'otkazano'
}

export interface CartItem {
  toy: Toy;
  quantity: number;
  status: ToyStatus;
  addedAt: Date;
}
