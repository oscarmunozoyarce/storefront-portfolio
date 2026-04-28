export const categoryTitles: Record<string, string> = {
  all: "Browse All Available Products",
  groceries: "Placeholder Title",
};

export const formatCategory = (value: string) =>
  value.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
