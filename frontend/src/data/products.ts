import type { Product } from "../types";

const art = (icon: string) =>
  "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><rect width="4" height="3" fill="#1E293B"/><text x="2" y="2" font-size="1.4" text-anchor="middle">${icon}</text></svg>`);

const rows: [string, string, number, string, string][] = [
  ["Aero 14 Laptop", "Laptops", 1199, "14-inch OLED, 16 GB RAM, 512 GB SSD", "💻"],
  ["Forge 16 Laptop", "Laptops", 1899, "16-inch creator laptop with RTX graphics", "💻"],
  ["Lite 13 Laptop", "Laptops", 749, "Fanless 13-inch with all-day battery", "💻"],
  ["Pulse X Phone", "Phones", 899, "6.5-inch 120 Hz display, triple camera", "📱"],
  ["Pulse Mini Phone", "Phones", 599, "Compact 5.8-inch with fast charging", "📱"],
  ["Slate 11 Tablet", "Tablets", 499, "11-inch display with stylus support", "📲"],
  ["Halo ANC Headphones", "Audio", 249, "Over-ear noise cancelling, 40 h battery", "🎧"],
  ["Dot Earbuds", "Audio", 99, "True wireless with water resistance", "🎧"],
  ["Boom Speaker", "Audio", 129, "Portable Bluetooth speaker", "🔊"],
  ["Studio USB Mic", "Audio", 119, "Cardioid condenser for calls and streaming", "🎙️"],
  ["View 27 Monitor", "Monitors", 329, "27-inch QHD IPS, 165 Hz", "🖥️"],
  ["View 34 Ultrawide", "Monitors", 549, "34-inch curved ultrawide", "🖥️"],
  ["Tactile K75 Keyboard", "Accessories", 109, "Hot-swappable mechanical keyboard", "⌨️"],
  ["Glide Mouse", "Accessories", 59, "Ergonomic wireless mouse", "🖱️"],
  ["4K Webcam", "Accessories", 139, "Autofocus and dual microphones", "📷"],
  ["USB-C Dock", "Accessories", 159, "Dual display, 100 W passthrough", "🔌"],
  ["Vault 1TB SSD", "Storage", 89, "Portable SSD, up to 1050 MB/s", "💾"],
  ["Core Watch", "Wearables", 229, "GPS, heart rate and sleep tracking", "⌚"],
  ["Arc Gamepad", "Gaming", 69, "Low-latency wireless controller", "🎮"],
  ["Mesh Wi-Fi 6 Kit", "Networking", 199, "Three nodes for whole-home coverage", "📡"],
];

export const products: Product[] = rows.map(([name, category, price, description, icon], i) =>
  ({ id: i + 1, name, category, price, description, image: art(icon) }));
export const money = (v: number | string) => `$${Number(v).toFixed(2)}`;
