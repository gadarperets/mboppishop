import { Star } from "lucide-react";

export default function StarRating({
  rating,
  count,
  size = 14,
}: {
  rating: number;
  count?: number;
  size?: number;
}) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={size}
            className={
              i <= Math.round(rating)
                ? "fill-clay text-clay"
                : "fill-sand-dark text-sand-dark"
            }
          />
        ))}
      </div>
      {count !== undefined && (
        <span className="text-stone text-xs">({count})</span>
      )}
    </div>
  );
}
