const TONES: Record<string, string> = {
  CONFIRMED: "green", SUCCESS: "green", SUCCESSFUL: "green", SUCCEEDED: "green", COMPLETED: "green", PAID: "green",
  PAYMENT_FAILED: "red", FAILED: "red", FAILURE: "red", DECLINED: "red",
  PENDING: "amber", PROCESSING: "amber",
  CANCELLED: "gray", CANCELED: "gray", REFUNDED: "blue",
};
export default function StatusBadge({ status }: { status: string }) {
  const key = status.trim().toUpperCase().replace(/[\s-]+/g, "_");
  const label = key.charAt(0) + key.slice(1).toLowerCase().replace(/_/g, " ");
  return <span className={`badge ${TONES[key] ?? "blue"}`}>{label}</span>;
}
