interface AvailabilityFilterProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function AvailabilityFilter({
  checked,
  onChange,
}: AvailabilityFilterProps) {
  return (
    <label className="tw:inline-flex tw:items-center tw:gap-2">
      <input
        type="checkbox"
        name="available"
        value="true"
        checked={checked}
        onChange={(event) => onChange(event.currentTarget.checked)}
      />
      فقط اعضای آمادهٔ همکاری
    </label>
  );
}
