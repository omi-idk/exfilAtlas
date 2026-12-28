import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type TextProps,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { ReactNode } from "react";
import type { Mode, Task } from "./domain";
import { useCopy } from "./i18n";

export const colors = {
  bg: "#111514",
  panel: "#252C29",
  accent: "#9EAF86",
  warn: "#D6B779",
  text: "#C6CBC4",
  bright: "#F1F4ED",
  muted: "#A4ADA6",
  line: "#3A443F",
};
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };
export const tokens = {
  border: 1,
  radius: 6,
  icon: 20,
  touch: 48,
  transitionMs: 0,
  regular: "Inter_400Regular",
  bold: "Inter_600SemiBold",
  mono: "JetBrainsMono_500Medium",
};
export const modes: Record<Mode, string> = {
  regular: "PvP Zone",
  pve: "PvE Zone",
  "pvp-season": "PvP Season",
};
export const flags = ["kappa", "story", "prestige"] as const;
export type Flag = (typeof flags)[number];

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  column: {
    flex: 1,
    width: "100%",
    maxWidth: 800,
    alignSelf: "center",
    paddingHorizontal: space.lg,
  },
  row: { flexDirection: "row", alignItems: "center", gap: space.sm },
  body: { fontSize: 15, fontFamily: tokens.regular, color: colors.text },
  heading: { fontSize: 23, fontFamily: tokens.bold, color: colors.bright },
  label: { fontSize: 16, fontFamily: tokens.bold, color: colors.bright },
  meta: { fontSize: 12, fontFamily: tokens.mono, color: colors.muted },
  button: {
    minHeight: tokens.touch,
    minWidth: tokens.touch,
    paddingHorizontal: space.md,
    borderRadius: tokens.radius,
    backgroundColor: colors.panel,
    justifyContent: "center",
  },
});
export const row = styles.row;
export function Page({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.column}>{children}</View>
    </SafeAreaView>
  );
}
export function Txt({
  variant = "body",
  style,
  ...props
}: TextProps & { variant?: "body" | "heading" | "meta" | "label" }) {
  return <Text {...props} style={[styles[variant], style]} />;
}
export function Button({
  label,
  onPress,
  icon,
  compact,
  active,
  disabled,
  grow,
  accessibilityLabel,
}: {
  label: string;
  onPress: () => void;
  icon?: ReactNode;
  compact?: boolean;
  active?: boolean;
  disabled?: boolean;
  grow?: boolean;
  accessibilityLabel?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected: active, disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        row,
        styles.button,
        grow && { flex: 1 },
        active && { backgroundColor: colors.accent },
        { opacity: disabled ? 0.58 : pressed ? 0.76 : 1 },
      ]}
    >
      {icon}
      {!compact && (
        <Txt
          style={{
            flexShrink: 1,
            textAlign: "center",
            fontFamily: tokens.bold,
            fontSize: 14,
            color: active ? colors.bg : colors.bright,
          }}
        >
          {label}
        </Txt>
      )}
    </Pressable>
  );
}
export function Language() {
  const { spanish, t, toggle } = useCopy();
  return (
    <Button
      accessibilityLabel={t("change")}
      label={spanish ? "EN" : "ES"}
      onPress={toggle}
    />
  );
}
export function taskMetadata(task: Task, missing: string) {
  return [task.trader || missing, task.maps.join(", ") || missing].join(
    "  /  ",
  );
}
