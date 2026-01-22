import MenuItem from "./MenuItem";
import { MenuItem as MenuItemType } from "@/types/menu";

type Props = {
  name: string;
  items: MenuItemType[];
};

export default function MenuCategory({ name, items }: Props) {
  return (
    <div className="mb-6 bg-white p-4 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-3">{name}</h2>

      {items.map((item, index) => (
        <MenuItem key={index} {...item} />
      ))}
    </div>
  );
}
