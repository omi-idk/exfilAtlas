import { fireEvent, render, screen } from "@testing-library/react-native";
import Catalog from "../app/index";
jest.mock("expo-localization", () => ({
  getLocales: () => [{ languageCode: "es" }],
}));
jest.mock("expo-router", () => ({ router: { push: jest.fn() } }));
jest.mock("./catalog", () => {
  const all = [
    { id: "a", name: "A", maps: ["Customs"], trader: "Skier", kappa: true },
    { id: "b", name: "B", maps: ["Customs"], trader: "Other", kappa: true },
    { id: "c", name: "C", maps: ["Woods"], trader: "Skier", kappa: true },
    { id: "d", name: "D", maps: ["Customs"], trader: "Skier", kappa: null },
  ];
  return {
    useCatalog: () => ({ mode: "regular", query: "", tasks: all, all }),
  };
});
it("combina mapa, comerciante y Kappa sin incluir valores desconocidos", async () => {
  await render(<Catalog />);
  await fireEvent.press(screen.getByLabelText(/Filtros/));
  for (const label of ["Customs", "Skier", "Kappa", "Ver resultados"])
    await fireEvent.press(screen.getByText(label));
  expect(screen.getByText("1 / 4")).toBeTruthy();
  expect(screen.getByText("A")).toBeTruthy();
}, 30000);
