import { router } from "expo-router";
import ChevronRight from "lucide-react-native/icons/chevron-right";
import Compass from "lucide-react-native/icons/compass";
import Database from "lucide-react-native/icons/database";
import RefreshCw from "lucide-react-native/icons/refresh-cw";
import Search from "lucide-react-native/icons/search";
import SlidersHorizontal from "lucide-react-native/icons/sliders-horizontal";
import X from "lucide-react-native/icons/x";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from "react-native";
import { useCatalog } from "../src/catalog";
import type { Mode, Task } from "../src/domain";
import { useCopy } from "../src/i18n";
import {
  Button,
  colors,
  flags,
  type Flag,
  Language,
  modes,
  Page,
  row,
  space,
  taskMetadata,
  tokens,
  Txt,
} from "../src/ui";

type Selection = { trader?: string; map?: string; flag?: Flag };
function choices(values: string[]) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}
function Filters({
  all,
  value,
  set,
  close,
}: {
  all: Task[];
  value: Selection;
  set: (value: Selection) => void;
  close: () => void;
}) {
  const { t } = useCopy();
  return (
    <Modal visible onRequestClose={close} animationType="none">
      <Page>
        <View style={[row, { paddingVertical: space.sm }]}>
          <Txt variant="heading" style={{ flex: 1 }}>
            {t("filters")}
          </Txt>
          <Button label={t("reset")} onPress={() => set({})} />
          <Button
            compact
            label={t("close")}
            icon={<X color={colors.text} />}
            onPress={close}
          />
        </View>
        <ScrollView
          contentContainerStyle={{ gap: space.md, paddingVertical: space.lg }}
        >
          {(["trader", "map"] as const).map((key) => (
            <View key={key} style={{ gap: space.sm }}>
              <Txt variant="label">{t(key)}</Txt>
              <View style={[row, { flexWrap: "wrap" }]}>
                <Button
                  active={!value[key]}
                  label={t("all")}
                  onPress={() => set({ ...value, [key]: undefined })}
                />
                {choices(
                  all.flatMap((task) =>
                    key === "map"
                      ? task.maps
                      : task.trader
                        ? [task.trader]
                        : [],
                  ),
                ).map((item) => (
                  <Button
                    key={item}
                    active={item === value[key]}
                    label={item}
                    onPress={() => set({ ...value, [key]: item })}
                  />
                ))}
              </View>
            </View>
          ))}
          <Txt variant="label">{t("type")}</Txt>
          <View style={[row, { flexWrap: "wrap" }]}>
            <Button
              active={!value.flag}
              label={t("all")}
              onPress={() => set({ ...value, flag: undefined })}
            />
            {flags.map((flag) => (
              <Button
                key={flag}
                active={value.flag === flag}
                disabled={!all.some((item) => item[flag] != null)}
                label={flag === "kappa" ? "Kappa" : t(flag)}
                onPress={() => set({ ...value, flag })}
              />
            ))}
          </View>
          <Txt variant="meta">{t("flagHint")}</Txt>
        </ScrollView>
        <Button active label={t("results")} onPress={close} />
      </Page>
    </Modal>
  );
}

export default function Catalog() {
  const {
    mode,
    setMode,
    query,
    setQuery,
    tasks,
    sync,
    busy,
    error,
    updated,
    all,
  } = useCatalog();
  const { title, t, locale, spanish } = useCopy();
  const [filters, setFilters] = useState<Selection>({});
  const [visible, show] = useState(false);
  const count = Object.values(filters).filter(Boolean).length;
  const matches = useMemo(
    () =>
      tasks.filter(
        (task) =>
          (!filters.map || task.maps.includes(filters.map)) &&
          (!filters.trader || task.trader === filters.trader) &&
          (!filters.flag || task[filters.flag] === true),
      ),
    [tasks, filters],
  );
  const isEmpty = all.length === 0;
  return (
    <Page>
      <View style={[row, { paddingVertical: space.sm }]}>
        <Compass size={28} color={colors.accent} />
        <View style={{ flex: 1 }}>
          <Txt variant="label">EXFIL ATLAS</Txt>
          <Txt variant="meta">Plan. Loot. Extract.</Txt>
        </View>
        <Language />
        <Button
          label={t("sync")}
          compact
          disabled={busy}
          onPress={sync}
          icon={
            busy ? (
              <ActivityIndicator color={colors.accent} />
            ) : (
              <RefreshCw size={tokens.icon} color={colors.accent} />
            )
          }
        />
      </View>
      <View style={[row, { paddingVertical: space.md }]}>
        <Txt accessibilityRole="header" variant="heading">
          {t("catalog")}
        </Txt>
        <Txt variant="meta" style={{ color: colors.accent }}>
          {matches.length} / {all.length}
        </Txt>
      </View>
      <View style={row}>
        <View
          style={[
            row,
            {
              flex: 1,
              paddingLeft: space.md,
              borderRadius: tokens.radius,
              backgroundColor: colors.panel,
            },
          ]}
        >
          <Search size={tokens.icon} color={colors.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            accessibilityLabel={t("search")}
            placeholder={t("search")}
            placeholderTextColor={colors.muted}
            style={{
              flex: 1,
              color: colors.bright,
              fontFamily: tokens.regular,
              minHeight: tokens.touch,
              fontSize: 15,
            }}
            autoCorrect={false}
            returnKeyType="search"
            selectionColor={colors.accent}
          />
          {!!query && (
            <Button
              label={t("clear")}
              compact
              icon={<X size={18} color={colors.text} />}
              onPress={() => setQuery("")}
            />
          )}
        </View>
        <Button
          label={count ? String(count) : t("filters")}
          accessibilityLabel={t("filters") + " " + count}
          compact={!count}
          active={!!count}
          icon={
            <SlidersHorizontal
              color={count ? colors.bg : colors.text}
              size={tokens.icon}
            />
          }
          onPress={() => show(true)}
        />
      </View>
      {visible && (
        <Filters
          value={filters}
          set={setFilters}
          all={all}
          close={() => show(false)}
        />
      )}
      {error && (
        <Txt
          accessibilityRole="alert"
          style={{ color: colors.warn, marginTop: space.md }}
        >
          {t("failed")}
        </Txt>
      )}
      <FlatList
        keyboardShouldPersistTaps="handled"
        data={matches}
        keyExtractor={(task) => task.id}
        style={{ flex: 1 }}
        ListHeaderComponent={
          updated ? (
            <View style={[row, { paddingVertical: space.md }]}>
              <Database size={14} color={colors.accent} />
              <Txt variant="meta" style={{ flex: 1 }}>
                {t("saved")} · {new Date(updated).toLocaleString(locale)}
              </Txt>
            </View>
          ) : undefined
        }
        ListEmptyComponent={
          <View style={{ paddingVertical: space.xl, gap: space.md }}>
            <Txt variant="label">
              {isEmpty ? (busy ? t("syncing") : t("empty")) : t("none")}
            </Txt>
            {!(busy && isEmpty) && (
              <>
                <Txt>{isEmpty ? t("download") : t("tryAgain")}</Txt>
                {isEmpty ? (
                  <Button active label={t("sync")} onPress={sync} />
                ) : (
                  <Button
                    label={t("reset")}
                    onPress={() => {
                      setQuery("");
                      setFilters({});
                    }}
                  />
                )}
              </>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              router.push({ pathname: "/task", params: { id: item.id, mode } })
            }
            style={({ pressed }) => [
              row,
              {
                borderTopColor: colors.line,
                borderTopWidth: tokens.border,
                paddingVertical: space.lg,
                backgroundColor: pressed ? colors.panel : colors.bg,
              },
            ]}
          >
            <View style={{ flex: 1, gap: space.xs }}>
              <Txt variant="label">{title(item)}</Txt>
              {spanish && item.es && item.name !== item.es && (
                <Txt>{item.name}</Txt>
              )}
              <Txt variant="meta" numberOfLines={2}>
                {taskMetadata(item, t("missing"))}
              </Txt>
            </View>
            {item.kappa === true && (
              <Txt variant="meta" style={{ color: colors.warn }}>
                KAPPA
              </Txt>
            )}
            <ChevronRight color={colors.accent} size={tokens.icon} />
          </Pressable>
        )}
      />
      <View
        style={[row, { paddingVertical: space.sm }]}
        accessibilityLabel={t("mode")}
      >
        {(Object.keys(modes) as Mode[]).map((key) => (
          <Button
            key={key}
            grow
            active={key === mode}
            disabled={busy}
            label={modes[key]}
            onPress={() => {
              if (key !== mode) {
                setFilters({});
                setMode(key);
              }
            }}
          />
        ))}
      </View>
    </Page>
  );
}
