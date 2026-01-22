import { MenuItem as MenuItemType } from "@/types/menu";

export default function MenuItem({ name, price, type }: MenuItemType) {
  return (
    <div className="flex justify-between py-2 border-b">
      <span>
        {type === "veg" ? "🟢" : "🔴"} {name}
      </span>
      <span>₹{price}</span>
    </div>
  );
}
