import "@/i18n";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import selectGratitudesByDate from "@/store/selectors/selectGratitudesByDate";
import { addGratitude, editGratitude, removeGratitude } from "@/store/slices/gratitudesSlice";
import { useTranslation } from "react-i18next";
import Section from "./section";

export default function GratitudeSection({
  onFieldFocus,
}: {
  onFieldFocus?: (offsetY: number) => void;
}) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const currentSelectedDate = useAppSelector((state) => state.date.selectedDate);
  const gratitudes = useAppSelector((state) => selectGratitudesByDate(state, currentSelectedDate));

  const handleGratitudeSubmit = (value: string) => {
    dispatch(addGratitude({ date: currentSelectedDate, text: value }));
  };

  const handleEdit = (id: string, text: string) => {
    dispatch(editGratitude({ date: currentSelectedDate, id, text }));
  };

  const handleDelete = (id: string) => {
    dispatch(removeGratitude({ date: currentSelectedDate, id }));
  };

  return (
    <Section
      title={t("index.gratitudeTitle")}
      items={gratitudes}
      onEdit={handleEdit}
      onDelete={handleDelete}
      sectionId="gratitudes"
      onSubmit={handleGratitudeSubmit}
      buttonText={t("index.thank")}
      onFieldFocus={onFieldFocus}
    />
  );
}
