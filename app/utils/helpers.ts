export const isWithinPage = (
  page: number,
  pageLimit: number,
  index: number
): boolean => {
  const start = (page - 1) * pageLimit;
  const end = page * pageLimit;
  return index >= start && index < end;
};
