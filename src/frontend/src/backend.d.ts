import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Player {
    id: Principal;
    age: bigint;
    fullName: string;
    photoUrl: string;
    nationality: string;
    rating: bigint;
    position: Position;
}
export interface PlayerFilters {
    minRating?: bigint;
    minAge?: bigint;
    nationality?: string;
    maxAge?: bigint;
    position?: Position;
    maxRating?: bigint;
}
export enum Position {
    goalkeeper = "goalkeeper",
    midfielder = "midfielder",
    forward = "forward",
    defender = "defender"
}
export interface backendInterface {
    addPlayer(player: Player): Promise<void>;
    getFeaturedPlayers(): Promise<Array<Player>>;
    getFilteredPlayers(filters: PlayerFilters): Promise<Array<Player>>;
    getPlayersSortedByAge(): Promise<Array<Player>>;
    getPlayersSortedByNationality(): Promise<Array<Player>>;
    getTotalNewsletterSubscribers(): Promise<bigint>;
    getTotalPlayerCount(): Promise<bigint>;
    getTotalScoutCount(): Promise<bigint>;
    registerScout(): Promise<void>;
    subscribeNewsletter(email: string): Promise<void>;
}
