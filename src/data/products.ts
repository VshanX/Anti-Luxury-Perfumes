export interface Product {
  name: string;
  price: number;
  rating: number;
  reviews: number;
  glass: string;
  glassDeep: string;
  liquid: string;
  cap: "crystal" | "gold" | "dome";
}

export const products: Product[] = [
  {
    name: "Rose Divine",
    price: 129.99,
    rating: 4.9,
    reviews: 214,
    glass: "#f3d9d6",
    glassDeep: "#c9748a",
    liquid: "#e39aab",
    cap: "gold",
  },
  {
    name: "Velvet Oud",
    price: 149.99,
    rating: 4.8,
    reviews: 176,
    glass: "#e4c39a",
    glassDeep: "#a97b3a",
    liquid: "#c98f3f",
    cap: "gold",
  },
  {
    name: "Citrus Luxe",
    price: 119.99,
    rating: 4.7,
    reviews: 152,
    glass: "#f0e2a8",
    glassDeep: "#c9a83f",
    liquid: "#e8c95c",
    cap: "crystal",
  },
  {
    name: "Amber Royale",
    price: 159.99,
    rating: 4.9,
    reviews: 241,
    glass: "#d9a8ae",
    glassDeep: "#8f3d4b",
    liquid: "#b85a6a",
    cap: "dome",
  },
  {
    name: "Midnight Bloom",
    price: 139.99,
    rating: 4.8,
    reviews: 188,
    glass: "#c98fa0",
    glassDeep: "#5c2233",
    liquid: "#8f3d54",
    cap: "crystal",
  },
];
