type OmittedNoUpdateValues<T> = {
  [Key in keyof T]?: Exclude<T[Key], null | undefined>;
};

/** Removes values that the caller treats as "leave the current value unchanged". */
export const omitNoUpdateValues = <T extends object>(values: T): OmittedNoUpdateValues<T> =>
  Object.fromEntries(
    Object.entries(values).filter(([_, value]) => {
      return value !== undefined && value !== null && !(typeof value === "string" && value.trim() === "");
    })
  ) as OmittedNoUpdateValues<T>;

export const optionalNumber = (value: unknown): number | undefined =>
  value === undefined || value === null || value === "" ? undefined : Number(value);
