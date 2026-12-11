import EditableEntry from "@/components/editable-entry";
import { colors, spacing } from "@/constants/theme";
import type { Entry } from "@/store/types";
import { StyleSheet, View } from "react-native";

export default function ItemsList({
  items,
  testID,
  onEdit,
  onDelete,
  onEditFocus,
}: {
  items: Entry[];
  testID: string;
  onEdit: (id: string, text: string) => void;
  onDelete: (id: string) => void;
  onEditFocus?: () => void;
}) {
  return (
    items.length > 0
      ? (
        <View style={styles.listContainer} testID={testID}>
          {items.map((item: Entry) => (
            <EditableEntry
              key={item.id}
              item={item}
              testID={`${testID}Item-${item.id}`}
              onSave={(text) => onEdit(item.id, text)}
              onDelete={() => onDelete(item.id)}
              onFocus={onEditFocus}
            />
          ))}
        </View>
      )
      : null
  );
}

const styles = StyleSheet.create({
  listContainer: {
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.borderSoft,
    gap: spacing.xs,
  },
});
