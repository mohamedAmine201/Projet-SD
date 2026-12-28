import type { Product } from "../types";

// Dark gradient tile with a blue line icon per category
const ICONS: Record<string, string> = {
  Laptops: "M5 6h14v10H5zM2 19h20",
  Phones: "M7 3h10v18H7zM11 18h2",
  Tablets: "M5 3h14v18H5zM11 18h2",
  Audio: "M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z",
  Monitors: "M3 4h18v12H3zM8 20h8M12 16v4",
  Accessories: "M3 7h18v10H3zM7 11h0M11 11h0M15 11h0M8 14h8",
  Storage: "M4 5h16v14H4zM4 14h16M8 17h0",
  Wearables: "M7 7h10v10H7zM9 7l1-4h4l1 4M9 17l1 4h4l1-4",
  Gaming: "M7 8h10a5 5 0 0 1 4 9c-2 2-4-2-5-2H8c-1 0-3 4-5 2a5 5 0 0 1 4-9zM8 11v3M6.500 12.500h3M16 12h0",
  Networking: "M5 12a10 10 0 0 1 14 0M8 15.500a6 6 0 0 1 8 0M12 19h0",
};
const art = (category: string) =>
  "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#1b2438"/><stop offset=".6" stop-color="#20232b"/></linearGradient></defs><rect width="100" height="100" fill="url(#g)"/><path transform="translate(41 41) scale(.75)" d="${ICONS[category]}" fill="none" stroke="#1e47a8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`);

const rows: [string, string, number, string][] = [
  ["Aero 14 Laptop", "Laptops", 1199, "14-inch OLED, 16 GB RAM, 512 GB SSD"],
  ["Forge 16 Laptop", "Laptops", 1899, "16-inch creator laptop with RTX graphics"],
  ["Lite 13 Laptop", "Laptops", 749, "Fanless 13-inch with all-day battery"],
  ["Pulse X Phone", "Phones", 899, "6.5-inch 120 Hz display, triple camera"],
  ["Pulse Mini Phone", "Phones", 599, "Compact 5.8-inch with fast charging"],
  ["Slate 11 Tablet", "Tablets", 499, "11-inch display with stylus support"],
  ["Halo ANC Headphones", "Audio", 249, "Over-ear noise cancelling, 40 h battery"],
  ["Dot Earbuds", "Audio", 99, "True wireless with water resistance"],
  ["Boom Speaker", "Audio", 129, "Portable Bluetooth speaker"],
  ["Studio USB Mic", "Audio", 119, "Cardioid condenser for calls and streaming"],
  ["View 27 Monitor", "Monitors", 329, "27-inch QHD IPS, 165 Hz"],
  ["View 34 Ultrawide", "Monitors", 549, "34-inch curved ultrawide"],
  ["Tactile K75 Keyboard", "Accessories", 109, "Hot-swappable mechanical keyboard"],
  ["Glide Mouse", "Accessories", 59, "Ergonomic wireless mouse"],
  ["4K Webcam", "Accessories", 139, "Autofocus and dual microphones"],
  ["USB-C Dock", "Accessories", 159, "Dual display, 100 W passthrough"],
  ["Vault 1TB SSD", "Storage", 89, "Portable SSD, up to 1050 MB/s"],
  ["Core Watch", "Wearables", 229, "GPS, heart rate and sleep tracking"],
  ["Arc Gamepad", "Gaming", 69, "Low-latency wireless controller"],
  ["Mesh Wi-Fi 6 Kit", "Networking", 199, "Three nodes for whole-home coverage"],
];

export const products: Product[] = rows.map(([name, category, price, description], i) =>
  ({ id: i + 1, name, category, price, description, image: art(category) }));
export const money = (v: number | string) => `$${Number(v).toFixed(2)}`;
