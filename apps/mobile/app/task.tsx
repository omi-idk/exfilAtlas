import { router, useLocalSearchParams } from "expo-router";
import ArrowLeft from "lucide-react-native/icons/arrow-left";
import ExternalLink from "lucide-react-native/icons/external-link";
import { useState } from "react";
import { Linking, ScrollView, View } from "react-native";
import { useCatalog } from "../src/catalog";
import { useCopy } from "../src/i18n";
import {
  Button,
  colors,
  flags,
  Language,
  modes,
  Page,
  row,
  space,
  Txt,
} from "../src/ui";

export default function TaskDetail() {
  const params = useLocalSearchParams<{ id: string; mode: string }>();
  const { all, mode } = useCatalog();
  const item =
    params.mode === mode
      ? all.find((task) => task.id === params.id)
      : undefined;
  const { spanish, t, title } = useCopy();
  const [failed, setFailed] = useState(false);
  const url = item?.url;
  return (
    <Page>
      <View style={[row, { paddingVertical: space.sm }]}>
        <Button
          label={t("back")}
          compact
          icon={<ArrowLeft color={colors.text} />}
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/")
          }
        />
        <Txt variant="meta" style={{ flex: 1 }}>
          {t("detail")} / {modes[mode]}
        </Txt>
        <Language />
      </View>
      {!item ? (
        <Txt>{t("absent")}</Txt>
      ) : (
        <ScrollView
          contentContainerStyle={{ paddingVertical: space.lg, gap: space.md }}
        >
          <Txt accessibilityRole="header" variant="heading">
            {title(item)}
          </Txt>
          {spanish && (
            <Txt>
              {item.es ? t("original") + " · " + item.name : t("noTranslation")}
            </Txt>
          )}
          <View
            style={{
              padding: space.lg,
              backgroundColor: colors.panel,
              gap: space.sm,
            }}
          >
            <Txt>
              {t("trader")} · {item.trader || t("missing")}
            </Txt>
            <Txt>
              {t("map")} · {item.maps.join(", ") || t("missing")}
            </Txt>
            {flags.map((key) => (
              <Txt key={key} variant="meta">
                {key === "kappa" ? "Kappa" : t(key)} ·{" "}
                {item[key] == null
                  ? t("unknown")
                  : item[key]
                    ? t("yes")
                    : t("no")}
              </Txt>
            ))}
          </View>
          <Txt style={{ color: colors.warn }}>{t("note")}</Txt>
          {(["objectives", "requirements", "keys", "rewards"] as const).map(
            (section, index) => (
              <View
                key={section}
                style={{
                  borderTopWidth: 1,
                  borderTopColor: colors.line,
                  paddingVertical: space.sm,
                  gap: space.sm,
                }}
              >
                <View style={row}>
                  <Txt variant="meta" style={{ color: colors.accent }}>
                    0{index + 1}
                  </Txt>
                  <Txt variant="label" accessibilityRole="header">
                    {t(section)}
                  </Txt>
                </View>
                {item[section].length ? (
                  item[section].map((line, i) => (
                    <View key={i} style={[row, { alignItems: "flex-start" }]}>
                      <Txt style={{ color: colors.accent }}>•</Txt>
                      <Txt style={{ flex: 1 }} selectable>
                        {spanish && section === "objectives"
                          ? item.objectivesEs?.[i] || line
                          : line}
                      </Txt>
                    </View>
                  ))
                ) : (
                  <Txt variant="meta">{t("missing")}</Txt>
                )}
              </View>
            ),
          )}
          <Txt variant="meta" selectable>
            Tarkov.dev / {item.id}
          </Txt>
          {url ? (
            <Button
              label={t("source")}
              icon={<ExternalLink color={colors.text} size={18} />}
              onPress={() => {
                setFailed(false);
                void Linking.openURL(url).catch(() => setFailed(true));
              }}
            />
          ) : (
            <Txt>
              {t("source")} · {t("missing")}
            </Txt>
          )}
          {failed && (
            <Txt accessibilityRole="alert" style={{ color: colors.warn }}>
              {t("cannotOpen")}
            </Txt>
          )}
        </ScrollView>
      )}
    </Page>
  );
}
