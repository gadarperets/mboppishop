import { useState } from "react";
import { motion } from "framer-motion";
import { ThumbsUp, BadgeCheck, ChevronDown } from "lucide-react";
import { getReviewsByProduct } from "../data/reviews";
import ReviewForm from "./ReviewForm";
import StarRating from "./StarRating";

export default function ReviewSection({ productId }: { productId: string }) {
  const allReviews = getReviewsByProduct(productId);
  const [visible, setVisible] = useState(3);
  const [showForm, setShowForm] = useState(false);

  const avgRating =
    allReviews.length > 0
      ? allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length
      : 0;

  const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: allReviews.filter((r) => r.rating === star).length,
    pct: allReviews.length > 0 ? (allReviews.filter((r) => r.rating === star).length / allReviews.length) * 100 : 0,
  }));

  return (
    <div className="mt-12">
      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink mb-6">
        Avis clients ({allReviews.length})
      </h2>

      {/* Summary */}
      <div className="grid sm:grid-cols-2 gap-6 mb-8">
        <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-sand/50 border border-sand-dark">
          <p className="font-serif text-5xl font-bold text-ink">
            {avgRating.toFixed(1)}
          </p>
          <div className="mt-2">
            <StarRating rating={avgRating} size={18} />
          </div>
          <p className="text-stone text-sm mt-2">{allReviews.length} avis</p>
        </div>
        <div className="space-y-2">
          {ratingBreakdown.map(({ star, count, pct }) => (
            <div key={star} className="flex items-center gap-3">
              <span className="text-sm text-ink-soft w-12">{star} étoile{star > 1 ? "s" : ""}</span>
              <div className="flex-1 h-2 rounded-full bg-sand-dark overflow-hidden">
                <div className="h-full bg-clay rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
              <span className="text-sm text-stone w-8 text-right">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Write a review */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="mb-6 px-6 py-2.5 rounded-full border border-ink/15 text-ink font-semibold text-sm hover:bg-ink hover:text-cream transition-colors"
      >
        {showForm ? "Annuler" : "Écrire un avis"}
      </button>
      {showForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mb-8 overflow-hidden"
        >
          <ReviewForm productId={productId} />
        </motion.div>
      )}

      {/* Reviews list */}
      <div className="space-y-4">
        {allReviews.slice(0, visible).map((review) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-2xl bg-sand/40 border border-sand-dark/40"
          >
            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-cream font-serif font-bold text-sm shrink-0"
                style={{ backgroundColor: review.authorColor }}
              >
                {review.authorInitials}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-semibold text-ink">{review.authorName}</p>
                  {review.verified && (
                    <span className="inline-flex items-center gap-1 text-xs text-sage">
                      <BadgeCheck size={13} /> Achat vérifié
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <StarRating rating={review.rating} size={12} />
                  <span className="text-xs text-stone">
                    {new Date(review.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                  </span>
                </div>
                <p className="font-semibold text-ink mt-2">{review.title}</p>
                <p className="text-ink-soft text-sm mt-1 leading-relaxed">{review.comment}</p>
                <button className="mt-3 inline-flex items-center gap-1.5 text-xs text-stone hover:text-clay transition-colors">
                  <ThumbsUp size={13} /> Utile ({review.helpful})
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {visible < allReviews.length && (
        <button
          onClick={() => setVisible(visible + 3)}
          className="mt-6 inline-flex items-center gap-2 text-clay font-semibold text-sm hover:underline"
        >
          Voir plus d'avis <ChevronDown size={16} />
        </button>
      )}
    </div>
  );
}
