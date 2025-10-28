import Dexie, { Table } from "dexie";

export interface Player {
  PLAYER_ID: string;
  FIRST_NAME: string;
  LAST_NAME: string;
  TEAM_ABBREVIATION: string;
  SEASON: string;
  SEASON_GAMES_PLAYED: number;
  SEASON_POINTS: number;
  SEASON_REBOUNDS: number;
  SEASON_ASSISTS: number;
  LAST10_GAMES_PLAYED: number;
  LAST10_POINTS: number;
  LAST10_REBOUNDS: number;
  LAST10_ASSISTS: number;
}

export class NBAStatsDB extends Dexie {
  players!: Table<Player, string>;

  constructor() {
    super("NBAStatsDB");
    this.version(1).stores({
      players: "PLAYER_ID,FIRST_NAME,LAST_NAME,TEAM_ABBREVIATION",
    });
  }
}

export const db = new NBAStatsDB();
