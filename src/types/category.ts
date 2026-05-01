export type CategoryNode = {
  id: number;
  name: string;
  slug: string;
  children: CategoryNode[];
};