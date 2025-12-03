import React from "react";
import "./App.css";
export default function App() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-4">Welcome to Flavor Haven</h1>
      <h2 className="text-2xl font-semibold mb-2">Your Favorite Food, Fresh & Fast</h2>
      <p className="mb-4 max-w-xl">
        At Flavor Haven, we bring you delicious meals made with love. Explore our menu, order your favorites, and enjoy a delightful dining experience.
      </p>

      <h2 className="text-xl font-semibold mb-2">Why Choose Us?</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>Fresh ingredients sourced daily</li>
        <li>Fast delivery right to your door</li>
        <li>Wide variety of meals & desserts</li>
        <li>Friendly customer service</li>
      </ul>

      <p className="mt-6 max-w-xl">
        Stay tuned! This is just the beginning of your dream restaurant project.
      </p>
    </div>
  );
}
