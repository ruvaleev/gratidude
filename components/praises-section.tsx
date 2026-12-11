import "@/i18n";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import selectPraisesByDate from "@/store/selectors/selectPraisesByDate";
import { addPraise, editPraise, removePraise } from "@/store/slices/praisesSlice";
import { useTranslation } from "react-i18next";
import Section from "./section";

export default function PraisesSection({
  onFieldFocus,
}: {
  onFieldFocus?: (offsetY: number) => void;
}) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const currentSelectedDate = useAppSelector((state) => state.date.selectedDate);
  const praises = useAppSelector((state) => selectPraisesByDate(state, currentSelectedDate));

  const handlePraiseSubmit = (value: string) => {
    dispatch(addPraise({ date: currentSelectedDate, text: value }));
  };

  const handleEdit = (id: string, text: string) => {
    dispatch(editPraise({ date: currentSelectedDate, id, text }));
  };

  const handleDelete = (id: string) => {
    dispatch(removePraise({ date: currentSelectedDate, id }));
  };

  return (
    <Section
      title={t("index.praiseTitle")}
      items={praises}
      onEdit={handleEdit}
      onDelete={handleDelete}
      sectionId="praises"
      onSubmit={handlePraiseSubmit}
      buttonText={t("index.praise")}
      onFieldFocus={onFieldFocus}
    />
  );
}
