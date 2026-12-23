import type { StaticImageData } from "next/image";
import seasoning from "@/public/seasoning.jpg";
import steak from "@/public/steak.jpg";
import table from "@/public/table.jpg";

export { seasoning, steak, table };

/** Vatra is a fictional restaurant, so everything here is invented. */
export const site = {
  name: "Vatra",
  description: "A concept site for a restaurant that cooks everything over an oak fire.",
  credit: { name: "Saumya", href: "https://saumyaa.xyz" },
};

export const nav = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#visit", label: "Visit" },
];

export type Course = {
  id: string;
  title: string;
  photo: StaticImageData;
  alt: string;
  /** CSS object-position, so one photo can be cropped several ways. */
  focus: string;
  /** Optional zoom, centred on the given point. */
  zoom?: { scale: number; origin: string };
  dishes: { name: string; note: string; price: number }[];
};

export const courses: Course[] = [
  {
    id: "grill",
    title: "From the grill",
    photo: steak,
    alt: "Sliced fillet with grill marks and rosemary on a green plate",
    focus: "50% 100%",
    dishes: [
      { name: "Aged fillet, 220 g", note: "Rosemary, burnt tomato, its own juice", price: 42 },
      { name: "Lamb rump", note: "Anchovy butter, charred leek", price: 34 },
      { name: "Half chicken", note: "Two days in buttermilk, lemon ash", price: 27 },
      { name: "Hispi cabbage", note: "Blackened whole, hazelnut, brown butter", price: 19 },
    ],
  },
  {
    id: "pan",
    title: "From the pan",
    photo: seasoning,
    alt: "Pepper and squash stew with fresh herbs in a white bowl",
    focus: "50% 100%",
    dishes: [
      { name: "Pepper and squash stew", note: "Smoked over embers first, then slow", price: 18 },
      { name: "Prawns in their shells", note: "Chilli, garlic, a lot of bread", price: 24 },
      { name: "Beans in the ashes", note: "Cooked overnight in what is left of the fire", price: 14 },
    ],
  },
  {
    id: "garden",
    title: "From the garden",
    photo: table,
    alt: "Leaf salad with roast tomato on a black plate",
    focus: "20% 100%",
    zoom: { scale: 1.45, origin: "15% 88%" },
    dishes: [
      { name: "Leaves and roast tomato", note: "Shallot, hard cheese, vinegar", price: 12 },
      { name: "Beetroot from the coals", note: "Soured cream, horseradish", price: 13 },
      { name: "Potatoes in hay", note: "Smoked salt, chive", price: 9 },
    ],
  },
  {
    id: "wine",
    title: "Wine",
    photo: table,
    alt: "Glasses of white wine on a dark table with flowers",
    focus: "50% 22%",
    zoom: { scale: 1.45, origin: "55% 38%" },
    dishes: [
      { name: "House white, glass", note: "Dry, stony, good with smoke", price: 8 },
      { name: "House red, glass", note: "Dark fruit, a little pepper", price: 8 },
      { name: "Bottle from the cellar", note: "Sixty to choose from, starting at", price: 32 },
    ],
  },
];

export const doneness = [
  { upTo: 51, name: "Blue", text: "Seared outside, cool in the middle. For people who already know." },
  { upTo: 55, name: "Rare", text: "Red and soft all the way through, warm at the centre." },
  { upTo: 59, name: "Medium rare", text: "What the kitchen would order. Pink, and the fat has just started to melt." },
  { upTo: 64, name: "Medium", text: "Pink in the middle, firm at the edge." },
  { upTo: 69, name: "Medium well", text: "A trace of pink. We rest it longer to keep it juicy." },
  { upTo: 99, name: "Well done", text: "No pink. Allow another ten minutes, and nobody will say a word." },
];
