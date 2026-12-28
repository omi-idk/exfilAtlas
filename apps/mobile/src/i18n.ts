import { getLocales } from "expo-localization";
import { createInstance } from "i18next";
import { useSyncExternalStore } from "react";
import type { Task } from "./domain";

const es = {
  catalog: "Misiones",
  sync: "Sincronizar",
  syncing: "Actualizando…",
  search: "Buscar en español o inglés",
  clear: "Borrar búsqueda",
  filters: "Filtros",
  reset: "Restablecer",
  all: "Todos",
  results: "Ver resultados",
  trader: "Comerciante",
  map: "Mapa",
  type: "Categoría",
  story: "Historia",
  prestige: "Requiere prestigio",
  none: "Sin resultados",
  tryAgain: "Prueba con otro nombre o cambia los filtros.",
  empty: "Catálogo sin descargar",
  download:
    "Sincroniza esta modalidad con Tarkov.dev para consultar sus misiones sin conexión.",
  failed:
    "Error al consultar o actualizar el catálogo. Revisa la conexión y el almacenamiento disponible.",
  saved: "Última sincronización",
  local: "Copia local",
  missing: "Sin datos",
  unknown: "Sin verificar",
  back: "Volver",
  detail: "Detalle",
  absent: "Misión no disponible en este catálogo.",
  objectives: "Objetivos",
  requirements: "Requisitos",
  rewards: "Recompensas",
  keys: "Llaves",
  source: "Abrir fuente",
  cannotOpen: "No se pudo abrir el enlace.",
  original: "Nombre original",
  noTranslation: "Traducción no disponible",
  note: "Algunos detalles están en inglés. Los requisitos y las recompensas pueden estar incompletos.",
  close: "Cerrar",
  flagHint:
    "Solo misiones marcadas por la fuente. Sin datos para las categorías atenuadas.",
  mode: "Modalidad",
  yes: "Sí",
  no: "No",
  change: "Switch to English",
};
const en: Record<keyof typeof es, string> = {
  catalog: "Tasks",
  sync: "Sync",
  syncing: "Updating…",
  search: "Search in English or Spanish",
  clear: "Clear search",
  filters: "Filters",
  reset: "Reset",
  all: "All",
  results: "View results",
  trader: "Trader",
  map: "Map",
  type: "Category",
  story: "Story",
  prestige: "Requires prestige",
  none: "No results",
  tryAgain: "Try another name or change your filters.",
  empty: "Catalog not downloaded",
  download: "Sync this mode with Tarkov.dev to browse its tasks offline.",
  failed:
    "Could not read or update the catalog. Check your connection and available storage.",
  saved: "Last sync",
  local: "Local copy",
  missing: "No data",
  unknown: "Unverified",
  back: "Back",
  detail: "Details",
  absent: "Task unavailable in this catalog.",
  objectives: "Objectives",
  requirements: "Requirements",
  rewards: "Rewards",
  keys: "Keys",
  source: "Open source link",
  cannotOpen: "Could not open the link.",
  original: "Original name",
  noTranslation: "No translation available",
  note: "Requirements and rewards may be incomplete.",
  close: "Close",
  flagHint: "Only tasks tagged by the source. Dimmed categories have no data.",
  mode: "Mode",
  yes: "Yes",
  no: "No",
  change: "Cambiar a español",
};

const i18n = createInstance();
void i18n.init({
  lng: getLocales()[0]?.languageCode === "en" ? "en" : "es-MX",
  fallbackLng: "es-MX",
  resources: { "es-MX": { translation: es }, en: { translation: en } },
  interpolation: { escapeValue: false },
});
function subscribe(listener: () => void) {
  i18n.on("languageChanged", listener);
  return () => {
    i18n.off("languageChanged", listener);
  };
}
const snapshot = () => i18n.language;
export function useCopy() {
  const locale = useSyncExternalStore(subscribe, snapshot, snapshot);
  const spanish = locale === "es-MX";
  return {
    locale,
    spanish,
    t: (key: keyof typeof es) => i18n.t(key) as string,
    toggle: () => {
      void i18n.changeLanguage(spanish ? "en" : "es-MX");
    },
    title: (task: Task) => (spanish && task.es ? task.es : task.name),
  };
}
