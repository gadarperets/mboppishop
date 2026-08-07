import type { Order, SebPayTransaction } from "../lib/types";

export const orders: Order[] = [
  {
    id: "ORD-2024-001", userId: "user-1", items: [
      { productId: "sac-voyage", productName: "Sac cuir « Voyage »", productImage: "/images/p-mode-1.jpg", price: 220, quantity: 1, sellerId: "studio-marais" },
      { productId: "collier-argent", productName: "Collier argent martelé", productImage: "/images/p-bijoux-1.jpg", price: 79, quantity: 1, sellerId: "or-et-argile" },
    ],
    subtotal: 299, shipping: 0, total: 299, status: "delivered", paymentStatus: "succeeded", paymentMethod: "SebPay",
    shippingAddress: { fullName: "Émilie Renard", address: "12 rue de la Paix", postalCode: "75002", city: "Paris", email: "emilie@example.com" },
    createdAt: "2024-11-15", trackingNumber: "BZT-3K8X9F",
  },
  {
    id: "ORD-2024-002", userId: "user-1", items: [
      { productId: "bougie-artisanale", productName: "Bougie parfumée artisanale", productImage: "/images/p-maison-1.jpg", price: 32, quantity: 2, sellerId: "atelier-chaleureux" },
    ],
    subtotal: 64, shipping: 0, total: 64, status: "shipped", paymentStatus: "succeeded", paymentMethod: "SebPay",
    shippingAddress: { fullName: "Émilie Renard", address: "12 rue de la Paix", postalCode: "75002", city: "Paris", email: "emilie@example.com" },
    createdAt: "2024-12-01", trackingNumber: "BZT-7M2P4Q",
  },
  {
    id: "ORD-2024-003", userId: "user-2", items: [
      { productId: "affiche-aurore", productName: "Affiche « Aurore boréale »", productImage: "/images/p-art-1.jpg", price: 39, quantity: 1, sellerId: "atelier-lumiere" },
    ],
    subtotal: 39, shipping: 5.9, total: 44.9, status: "paid", paymentStatus: "succeeded", paymentMethod: "SebPay",
    shippingAddress: { fullName: "Thomas Dupont", address: "5 av. Victor Hugo", postalCode: "69002", city: "Lyon", email: "thomas@example.com" },
    createdAt: "2024-12-10",
  },
];

export const transactions: SebPayTransaction[] = [
  { id: "SPY-001", orderId: "ORD-2024-001", amount: 299, status: "succeeded", cardLast4: "4242", cardBrand: "Visa", createdAt: "2024-11-15" },
  { id: "SPY-002", orderId: "ORD-2024-002", amount: 64, status: "succeeded", cardLast4: "4242", cardBrand: "Visa", createdAt: "2024-12-01" },
  { id: "SPY-003", orderId: "ORD-2024-003", amount: 44.9, status: "succeeded", cardLast4: "8888", cardBrand: "Mastercard", createdAt: "2024-12-10" },
];

export const getOrdersByUser = (userId: string) =>
  orders.filter((o) => o.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

export const getOrdersBySeller = (sellerId: string) =>
  orders.filter((o) => o.items.some((i) => i.sellerId === sellerId)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

export const getTransactionByOrder = (orderId: string) =>
  transactions.find((t) => t.orderId === orderId);
