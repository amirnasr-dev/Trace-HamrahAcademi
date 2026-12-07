export interface AvailabilitySearch {
  available?: true;
}

export function validateAvailabilitySearch(
  raw: Record<string, unknown>,
): AvailabilitySearch {
  const { available } = raw;
  return available === true || available === "true" ? { available: true } : {};
}
