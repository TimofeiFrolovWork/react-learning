export type StockBadgeProps = {
  inStock: boolean;
};
export function StockBadge({ inStock }: StockBadgeProps) {
  if (inStock) {
    return null;
  }
  return <span className="badge">Not in stock</span>;
}
