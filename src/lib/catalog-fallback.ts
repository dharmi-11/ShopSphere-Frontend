import { Category, Product, ProductListResponse } from "@/types";
import { ProductQueryInput } from "@/lib/query";

const fallbackCategories: Category[] = [
  {
    id: "category-electronics",
    name: "Electronics",
    slug: "electronics",
    description: "Smart gadgets, accessories, and lifestyle electronics.",
  },
  {
    id: "category-fashion",
    name: "Fashion",
    slug: "fashion",
    description: "Wardrobe essentials and seasonal picks.",
  },
  {
    id: "category-home-essentials",
    name: "Home Essentials",
    slug: "home-essentials",
    description: "Practical products to upgrade your home setup.",
  },
  {
    id: "category-books",
    name: "Books",
    slug: "books",
    description: "Popular reads for learning and leisure.",
  },
];

const categoryBySlug = new Map(
  fallbackCategories.map((category) => [category.slug, category]),
);

const fallbackProducts: Product[] = [
  {
    id: "product-aurora-wireless-headphones",
    name: "Aurora Wireless Headphones",
    slug: "aurora-wireless-headphones",
    description:
      "Noise-cancelling over-ear headphones with soft cushions and 40-hour battery life.",
    price: 5999,
    stock: 18,
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    categoryId: "category-electronics",
    category: categoryBySlug.get("electronics") ?? null,
  },
  {
    id: "product-nimbus-smart-watch",
    name: "Nimbus Smart Watch",
    slug: "nimbus-smart-watch",
    description:
      "Fitness-focused smartwatch with heart-rate tracking and AMOLED display.",
    price: 8499,
    stock: 12,
    imageUrl:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    categoryId: "category-electronics",
    category: categoryBySlug.get("electronics") ?? null,
  },
  {
    id: "product-classic-denim-jacket",
    name: "Classic Denim Jacket",
    slug: "classic-denim-jacket",
    description:
      "Versatile unisex denim jacket with relaxed fit and durable stitching.",
    price: 2499,
    stock: 20,
    imageUrl:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    categoryId: "category-fashion",
    category: categoryBySlug.get("fashion") ?? null,
  },
  {
    id: "product-minimal-table-lamp",
    name: "Minimal Table Lamp",
    slug: "minimal-table-lamp",
    description:
      "Warm ambient lighting with modern matte finish for study tables and work desks.",
    price: 1799,
    stock: 15,
    imageUrl:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    categoryId: "category-home-essentials",
    category: categoryBySlug.get("home-essentials") ?? null,
  },
  {
    id: "product-everyday-ceramic-mug-set",
    name: "Everyday Ceramic Mug Set",
    slug: "everyday-ceramic-mug-set",
    description:
      "Set of four ceramic mugs designed for coffee, tea, and cozy breaks.",
    price: 999,
    stock: 30,
    imageUrl:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80",
    categoryId: "category-home-essentials",
    category: categoryBySlug.get("home-essentials") ?? null,
  },
  {
    id: "product-the-startup-mindset",
    name: "The Startup Mindset",
    slug: "the-startup-mindset",
    description:
      "Beginner-friendly guide to building digital products and understanding business basics.",
    price: 699,
    stock: 40,
    imageUrl:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
    categoryId: "category-books",
    category: categoryBySlug.get("books") ?? null,
  },
];

function normalizeText(value: string) {
  return value.trim().toLowerCase();
}

export function getFallbackCategories() {
  return fallbackCategories;
}

export function getFallbackProducts() {
  return fallbackProducts;
}

export function getFallbackProductBySlug(slug: string) {
  return fallbackProducts.find((product) => product.slug === slug) ?? null;
}

export function getFallbackProductList(
  input: ProductQueryInput = {},
): ProductListResponse {
  let items = [...fallbackProducts];

  if (input.search) {
    const normalizedSearch = normalizeText(input.search);
    items = items.filter((product) => {
      const haystack = `${product.name} ${product.description}`.toLowerCase();
      return haystack.includes(normalizedSearch);
    });
  }

  if (input.category) {
    items = items.filter((product) => product.category?.slug === input.category);
  }

  if (input.minPrice !== undefined) {
    items = items.filter((product) => product.price >= input.minPrice!);
  }

  if (input.maxPrice !== undefined) {
    items = items.filter((product) => product.price <= input.maxPrice!);
  }

  switch (input.sortBy) {
    case "price-asc":
      items.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      items.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      items.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      break;
  }

  return {
    total: items.length,
    items,
  };
}
