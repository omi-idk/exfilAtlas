import {
  useMutation,
  useQuery,
  useQueryClient,
  useIsMutating,
} from "@tanstack/react-query";
import { useSQLiteContext } from "expo-sqlite";
import { create } from "zustand";
import { fetchTasks } from "./api";
import type { Mode } from "./domain";
import { readCatalog, replaceTasks, search } from "./database";

const useFilters = create<{
  mode: Mode;
  query: string;
  setMode: (mode: Mode) => void;
  setQuery: (query: string) => void;
}>((set) => ({
  mode: "regular",
  query: "",
  setMode: (mode) => set({ mode, query: "" }),
  setQuery: (query) => set({ query }),
}));
export function useCatalog() {
  const filters = useFilters();
  const { mode, query } = filters;
  const db = useSQLiteContext();
  const client = useQueryClient();
  const key = ["catalog", mode];
  const local = useQuery({
    queryKey: key,
    queryFn: () => readCatalog(db, mode),
    staleTime: Infinity,
  });
  const term = query.trim();
  const matches = useQuery({
    queryKey: [...key, term],
    queryFn: () => search(db, mode, term),
    enabled: !!term,
    gcTime: 30000,
  });
  const update = useMutation({
    mutationKey: ["sync", mode],
    mutationFn: async (selected: Mode) => {
      const tasks = await fetchTasks(selected);
      await replaceTasks(db, selected, tasks);
    },
    onSuccess: (_, selected) =>
      client.invalidateQueries({ queryKey: ["catalog", selected] }),
  });
  const busy = useIsMutating() > 0;
  const all = local.data?.all ?? [];
  const ids = new Set(matches.data);
  return {
    ...filters,
    all,
    tasks: term ? all.filter((task) => ids.has(task.id)) : all,
    updated: local.data?.updated ?? null,
    busy: busy || local.isPending,
    error:
      local.isError ||
      matches.isError ||
      (update.isError && update.variables === mode),
    sync: () => {
      if (!client.isMutating()) update.mutate(mode);
    },
  };
}
