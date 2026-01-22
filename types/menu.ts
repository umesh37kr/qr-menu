export type FoodType = "veg" | "non-veg";

export type MenuItem = {
  name: string;
  price: number;
  type: FoodType;
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

export type MenuData = {
  restaurantName: string;
  categories: MenuCategory[];
};
