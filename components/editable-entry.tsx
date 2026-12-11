import { colors, radius, spacing, text } from "@/constants/theme";
import "@/i18n";
import type { Entry } from "@/store/types";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

/**
 * One line of the diary that can be rewritten in place.
 *
 * Knows nothing about the store: it reports the new text through `onSave`, and
 * the caller decides which slice gets it. Tapping the line opens the field
 * right where the text was, in the same type, so nothing jumps.
 */
export default function EditableEntry({
  item,
  onSave,
  onDelete,
  onFocus,
  testID,
}: {
  item: Entry;
  /** Called with the trimmed text, only when it actually changed. */
  onSave: (text: string) => void;
  /** Offered only inside the open form, so the list itself stays clean. */
  onDelete: () => void;
  /** Lets the screen lift the field above the keyboard. */
  onFocus?: () => void;
  testID: string;
}) {
  const { t } = useTranslation();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(item.text);

  const trimmed = draft.trim();
  const canSave = trimmed.length > 0;

  const startEditing = () => {
    setDraft(item.text);
    setIsEditing(true);
  };

  const cancel = () => {
    setDraft(item.text);
    setIsEditing(false);
  };

  const save = () => {
    if (!canSave) return;
    if (trimmed !== item.text) onSave(trimmed);
    setIsEditing(false);
  };

  if (!isEditing) {
    return (
      <Pressable
        testID={testID}
        onPress={startEditing}
        accessibilityRole="button"
        accessibilityHint={t("entry.editHint")}
        style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      >
        <Text style={styles.text}>{item.text}</Text>
        <Ionicons
          name="create-outline"
          size={16}
          color={colors.textDisabled}
          style={styles.editIcon}
        />
      </Pressable>
    );
  }

  return (
    <View style={[styles.row, styles.rowEditing]} testID={`${testID}Editor`}>
      <TextInput
        testID={`${testID}Input`}
        style={[styles.text, styles.input]}
        value={draft}
        onChangeText={setDraft}
        onSubmitEditing={save}
        onFocus={onFocus}
        autoFocus
        multiline
        // Enter saves instead of breaking the line: entries are one thought each.
        submitBehavior="blurAndSubmit"
        returnKeyType="done"
        selectionColor={colors.accent}
        placeholder={t("index.placeholder")}
        placeholderTextColor={colors.textMuted}
      />

      <View style={styles.actions}>
        <Pressable
          testID={`${testID}Delete`}
          onPress={onDelete}
          hitSlop={spacing.sm}
          style={({ pressed }) => [styles.action, styles.deleteAction, pressed && styles.actionPressed]}
        >
          <Text style={[styles.actionText, styles.deleteText]}>{t("entry.delete")}</Text>
        </Pressable>
        <Pressable
          testID={`${testID}Cancel`}
          onPress={cancel}
          hitSlop={spacing.sm}
          style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}
        >
          <Text style={[styles.actionText, styles.cancelText]}>{t("entry.cancel")}</Text>
        </Pressable>
        <Pressable
          testID={`${testID}Save`}
          onPress={save}
          disabled={!canSave}
          hitSlop={spacing.sm}
          style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}
        >
          <Text style={[styles.actionText, canSave ? styles.saveText : styles.saveTextDisabled]}>
            {t("entry.save")}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  rowPressed: {
    backgroundColor: colors.surfaceSunken,
  },
  rowEditing: {
    backgroundColor: colors.surface,
    // A lifted card, not a border: a border would nudge the text by a pixel.
    shadowColor: colors.shadow,
    shadowOpacity: 0.06,
    shadowRadius: spacing.sm,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  text: {
    ...text.title,
    flex: 1,
    color: colors.text,
  },
  editIcon: {
    marginLeft: spacing.md,
    marginTop: spacing.xs,
  },
  input: {
    // Same box as the read-only text, so the line does not shift on tap.
    flexBasis: "100%",
    padding: 0,
    color: colors.textStrong,
    textAlignVertical: "top",
  },
  actions: {
    flexBasis: "100%",
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: spacing.xxl,
    marginTop: spacing.md,
  },
  action: {
    paddingVertical: spacing.xs,
  },
  /** Pushed to the far left, away from «Save», so it is not hit by accident. */
  deleteAction: {
    marginRight: "auto",
  },
  deleteText: {
    color: colors.danger,
  },
  actionPressed: {
    opacity: 0.6,
  },
  actionText: {
    ...text.label,
  },
  cancelText: {
    color: colors.textSubtle,
  },
  saveText: {
    color: colors.accent,
  },
  saveTextDisabled: {
    color: colors.textDisabled,
  },
});
