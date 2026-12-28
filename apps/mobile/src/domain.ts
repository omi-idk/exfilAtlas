export type Mode = "regular" | "pve" | "pvp-season";
export type Task = {
  id: string;
  name: string;
  es: string | null;
  trader: string | null;
  maps: string[];
  objectives: string[];
  objectivesEs?: string[];
  requirements: string[];
  rewards: string[];
  keys: string[];
  url: string | null;
  kappa: boolean | null;
  story: boolean | null;
  prestige: boolean | null;
};
export type Season = {
  id: string;
  startsAt: string | null;
  endsAt: string | null;
};
export type Profile = {
  id: string;
  level: number;
  faction: "USEC" | "BEAR";
  loyalty: Record<string, number>;
} & (
  | { mode: "regular" | "pve"; seasonId: null }
  | { mode: "pvp-season"; seasonId: string }
);
