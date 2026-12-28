import { parseTasks } from "./api";

// Reduced fixture from the regular catalog, 2026-12-24 UTC.
const id = "675c3582f6ddc329a90f9c6d";
const trader = "58330581ace78e27b8b10cee";
const map = "56f40101d2720b2a4d8b45d6";
const item = "569668774bdc2da2298b4568";
const title = id + " name";
const entry = {
  id,
  name: title,
  trader,
  map,
  minPlayerLevel: 0,
  factionName: "Any",
  kappaRequired: false,
  objectives: [{ description: "675c37d2da4b531ba8daaadd", maps: [map] }],
  taskRequirements: [],
  traderRequirements: [],
  otherRequirements: [
    {
      type: "globalVariable",
      variableId: "6a59f3ba06c8949abad30871",
      compareMethod: ">=",
      value: 1,
    },
  ],
  experience: 3000,
  finishRewards: {
    items: [{ item, count: 450 }],
    traderStanding: [{ trader, standing: 0.1 }],
  },
  wikiLink: "https://escapefromtarkov.fandom.com/wiki/Private_Club",
};
const labels = {
  en: {
    [title]: "Private Club",
    "675c37d2da4b531ba8daaadd": "Locate and obtain Skier's wallet on Customs",
  },
  mx: {
    [title]: "Club Privado",
    "675c37d2da4b531ba8daaadd":
      "Localiza y obtén la Billetera de Skier en Aduanas",
  },
  es: {},
  traders: { [trader + " Nickname"]: "Skier" },
  maps: { [map + " Name"]: "Customs" },
  items: { [item + " Name"]: "Euros" },
};
const data = { data: { tasks: { [id]: entry } } };
it("resuelve referencias sin inferir disponibilidad", () => {
  expect(parseTasks(data, labels)).toEqual([
    expect.objectContaining({
      id,
      name: "Private Club",
      es: "Club Privado",
      trader: "Skier",
      maps: ["Customs"],
      objectives: ["Locate and obtain Skier's wallet on Customs"],
      objectivesEs: ["Localiza y obtén la Billetera de Skier en Aduanas"],
      requirements: ["globalVariable 6a59f3ba06c8949abad30871 >= 1"],
      rewards: ["3000 XP", "450 × Euros", "Skier · 0.1"],
      kappa: false,
      story: null,
      prestige: null,
      url: entry.wikiLink,
    }),
  ]);
});
it("usa es como respaldo y distingue traducciones ausentes", () => {
  expect(parseTasks(data, { ...labels, mx: {}, es: labels.mx })[0]?.es).toBe(
    "Club Privado",
  );
  expect(parseTasks(data, { ...labels, mx: {} })[0]?.es).toBeNull();
});
it("rechaza reemplazos vacíos, corruptos o sin nombre", () => {
  expect(() => parseTasks({ data: { tasks: {} } }, labels)).toThrow();
  expect(() =>
    parseTasks({ data: { tasks: { wrong: entry } } }, labels),
  ).toThrow();
  expect(() => parseTasks(data, { ...labels, en: {} })).toThrow();
});
it("descarta enlaces a dominios externos", () => {
  expect(
    parseTasks(
      {
        data: {
          tasks: { [id]: { ...entry, wikiLink: "https://example.org" } },
        },
      },
      labels,
    )[0]?.url,
  ).toBeNull();
});
