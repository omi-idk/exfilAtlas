import { z } from "zod";
import type { Mode, Task } from "./domain";

const id = z.string().min(1);
const dictionary = z.record(id, z.string());
const dictionaries = z.object({
  en: dictionary,
  mx: dictionary,
  es: dictionary,
  maps: dictionary,
  traders: dictionary,
  items: dictionary,
});
const quest = z.object({
  id,
  name: id,
  trader: id,
  map: id.nullish(),
  wikiLink: z.string().nullish(),
  minPlayerLevel: z.number(),
  factionName: id,
  kappaRequired: z.boolean().nullish(),
  requiredPrestige: id.nullish(),
  objectives: z.array(
    z.object({
      description: z.string(),
      maps: z.array(id).nullish(),
      count: z.number().nullish(),
      optional: z.boolean().optional(),
    }),
  ),
  taskRequirements: z.array(z.object({ task: id, status: z.array(id) })),
  traderRequirements: z.array(
    z.object({
      trader: id,
      requirementType: id,
      compareMethod: id,
      value: z.number(),
    }),
  ),
  otherRequirements: z
    .array(
      z.object({
        type: id,
        traders: z.array(id).optional(),
        variableId: id.optional(),
        compareMethod: id.optional(),
        value: z.number().optional(),
      }),
    )
    .optional(),
  neededKeys: z.array(z.object({ keys: z.array(id) })).optional(),
  experience: z.number().nullish(),
  finishRewards: z.object({
    items: z.array(z.object({ item: id, count: z.number() })),
    traderStanding: z.array(z.object({ trader: id, standing: z.number() })),
  }),
});
const payload = z.object({ data: z.object({ tasks: z.record(id, quest) }) });
const unique = (values: string[]) => [...new Set(values)];

export function parseTasks(raw: unknown, translations: unknown): Task[] {
  const {
    data: { tasks },
  } = payload.parse(raw);
  const labels = dictionaries.parse(translations);
  if (!Object.keys(tasks).length) throw new Error("Empty catalog");
  const trader = (key: string) => labels.traders[key + " Nickname"] || key;
  const item = (key: string) => labels.items[key + " Name"] || key;
  return Object.entries(tasks).map(([key, t]) => {
    const name = labels.en[t.name];
    if (t.id !== key || !name?.trim())
      throw new Error("Invalid task identity or missing English title");
    const maps = unique(
      [
        ...(t.map ? [t.map] : []),
        ...t.objectives.flatMap((o) => o.maps ?? []),
      ].map((m) => labels.maps[m + " Name"] || m),
    );
    const requirements = [
      ...(t.minPlayerLevel > 0 ? ["Level ≥ " + t.minPlayerLevel] : []),
      ...(t.factionName === "Any" ? [] : [t.factionName]),
      ...(t.requiredPrestige ? ["Prestige " + t.requiredPrestige] : []),
      ...t.taskRequirements.map((r) => {
        const target = tasks[r.task];
        return (
          ((target && labels.en[target.name]) || r.task) +
          " · " +
          r.status.join(" / ")
        );
      }),
      ...t.traderRequirements.map((r) =>
        [trader(r.trader), r.requirementType, r.compareMethod, r.value].join(
          " ",
        ),
      ),
      ...(t.otherRequirements ?? []).map((r) =>
        [
          r.type,
          r.traders?.map(trader).join(", "),
          r.variableId,
          r.compareMethod,
          r.value,
        ]
          .filter((v) => v != null)
          .join(" "),
      ),
    ];
    const objectives = (spanish: boolean) =>
      t.objectives.map((o) => {
        const translation =
          spanish && (labels.mx[o.description] || labels.es[o.description]);
        const optional = spanish ? "(Opcional)" : "(Optional)";
        return [
          o.optional ? optional : "",
          translation || labels.en[o.description] || "—",
          o.count != null && o.count > 1 ? "× " + o.count : "",
        ]
          .filter(Boolean)
          .join(" ");
      });
    return {
      id: t.id,
      name,
      es: labels.mx[t.name] || labels.es[t.name] || null,
      trader: trader(t.trader),
      maps,
      objectives: objectives(false),
      objectivesEs: objectives(true),
      requirements,
      rewards: [
        ...(t.experience != null ? [t.experience + " XP"] : []),
        ...t.finishRewards.items.map((r) => r.count + " × " + item(r.item)),
        ...t.finishRewards.traderStanding.map(
          (r) => trader(r.trader) + " · " + r.standing,
        ),
      ],
      keys: unique((t.neededKeys ?? []).flatMap((r) => r.keys.map(item))),
      url: t.wikiLink?.startsWith("https://escapefromtarkov.fandom.com/wiki/")
        ? t.wikiLink
        : null,
      kappa: t.kappaRequired ?? null,
      story: null,
      prestige: t.requiredPrestige ? true : null,
    };
  });
}

export async function fetchTasks(mode: Mode): Promise<Task[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);
  async function get(path: string) {
    const response = await fetch(
      "https://json.tarkov.dev/" + mode + "/" + path,
      { signal: controller.signal },
    );
    if (!response.ok) throw new Error(path + " HTTP " + response.status);
    return response.json();
  }
  try {
    const [raw, en, mx, es, maps, traders, items] = await Promise.all(
      [
        "tasks",
        "tasks_en",
        "tasks_es-mx",
        "tasks_es",
        "maps_en",
        "traders_en",
        "items_en",
      ].map(get),
    );
    return parseTasks(raw, {
      en: en.data,
      mx: mx.data,
      es: es.data,
      maps: maps.data,
      traders: traders.data,
      items: items.data,
    });
  } finally {
    clearTimeout(timeout);
    controller.abort();
  }
}
