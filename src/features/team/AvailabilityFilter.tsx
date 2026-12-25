import { useLanguage } from "../../i18n/messages";
interface AvailabilityFilterProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function AvailabilityFilter({
  checked,
  onChange,
}: AvailabilityFilterProps) {
  const { t } = useLanguage();
  return (
    <label className="tw:inline-flex tw:items-center tw:gap-2">
      <input
        type="checkbox"
        name="available"
        value="true"
        checked={checked}
        onChange={(event) => onChange(event.currentTarget.checked)}
      />
      {t.availabilityFilter}
    </label>
  );
}
