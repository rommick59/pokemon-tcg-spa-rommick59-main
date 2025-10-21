import type {IUser} from "./Users.type";
import type {IPokemonCard} from "./Pokemon.type";

export interface IDeck {
    id: number;
    name: string;
    cards: IPokemonCard[];
    owner: IUser;
}

export interface ICreateDeck {
    name: string;
    cards: number[];
}