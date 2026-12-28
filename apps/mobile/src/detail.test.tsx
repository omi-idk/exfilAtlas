import { render, screen, fireEvent } from "@testing-library/react-native";
import TaskDetail from "../app/task";

jest.mock("expo-localization", () => ({
  getLocales: () => [{ languageCode: "es" }],
}));
jest.mock("expo-router", () => ({
  useLocalSearchParams: () => ({ id: "fixture", mode: "regular" }),
}));
jest.mock("./catalog", () => ({
  useCatalog: () => ({
    mode: "regular",
    all: [
      {
        id: "fixture",
        name: "Private Club",
        es: "Club Privado",
        maps: ["Customs"],
        trader: "Skier",
        objectives: ["Test objective"],
        requirements: [],
        keys: [],
        rewards: [],
        url: null,
        kappa: false,
        story: null,
        prestige: null,
      },
    ],
  }),
}));
it("muestra el detalle local, cambia de idioma y omite enlaces ausentes", async () => {
  await render(<TaskDetail />);
  expect(screen.getByText("Club Privado")).toBeTruthy();
  expect(screen.getByText(/Comerciante · Skier/)).toBeTruthy();
  expect(screen.queryByText("Abrir fuente")).toBeNull();
  await fireEvent.press(screen.getByText("EN"));
  expect(screen.getByText("Private Club")).toBeTruthy();
  expect(screen.getByText("Test objective")).toBeTruthy();
}, 30000);
