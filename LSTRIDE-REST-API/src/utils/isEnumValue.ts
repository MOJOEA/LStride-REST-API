export const isEnumValue = <T extends Record<string, string>>(
  values: T,
  value: unknown,
): value is T[keyof T] => Object.values(values).some((enumValue) => enumValue === value);
