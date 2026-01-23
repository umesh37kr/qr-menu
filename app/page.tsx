"use client";

import { useState } from "react";
import rawMenuData from "@/data/menu.json";
import MenuCategory from "@/components/MenuCategory";
import { MenuData, FoodType } from "@/types/menu";

const menuData = rawMenuData as MenuData;

export default function Home() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FoodType | "all">("all");

  const filteredCategories = menuData.categories
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => {
        const matchesSearch = item.name
          .toLowerCase()
          .includes(search.toLowerCase());

        const matchesFilter = filter === "all" ? true : item.type === filter;

        return matchesSearch && matchesFilter;
      }),
    }))
    .filter((category) => category.items.length > 0);

  return (
    <main className="min-h-screen bg-gray-100 p-4 max-w-xl mx-auto">
      <h1 className="text-3xl text-neutral-700 font-bold text-center mb-4">
        🍽 {menuData.restaurantName}
      </h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-3 px-4 py-2 rounded-lg border focus:outline-none focus:ring"
      />

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6">
        {["all", "veg", "non-veg"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type as any)}
            className={`flex-1 py-2 rounded-lg border text-sm font-medium
              ${
                filter === type
                  ? "bg-gray-800 text-white"
                  : "bg-white text-gray-900"
              }`}
          >
            {type === "all" ? "All" : type === "veg" ? "🟢 Veg" : "🔴 Non-Veg"}
          </button>
        ))}
      </div>

      {/* Menu */}
      {filteredCategories.map((category) => (
        <MenuCategory
          key={category.id}
          name={category.name}
          items={category.items}
        />
      ))}

      {filteredCategories.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No items found</p>
      )}
    </main>
  );
}
