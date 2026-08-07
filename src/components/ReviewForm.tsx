import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Star } from "lucide-react";

export default function ReviewForm({ productId }: { productId: string }) {
  const { user, isAuthenticated } = useAuth();
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="p-6 rounded-2xl bg-sand/50 border border-sand-dark text-center">
        <p className="text-ink-soft text-sm">
          <a href="/connexion" className="text-clay font-semibold hover:underline">Connectez-vous</a> pour laisser un avis.
        </p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="p-6 rounded-2xl bg-sage/10 border border-sage/30 text-center">
        <p className="font-serif text-lg text-ink mb-1">Merci pour votre avis !</p>
        <p className="text-stone text-sm">Votre commentaire sera publié après modération.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="p-6 rounded-2xl bg-sand/50 border border-sand-dark space-y-4"
    >
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-cream font-serif font-bold text-sm shrink-0"
          style={{ backgroundColor: user?.avatarColor }}
        >
          {user?.initials}
        </div>
        <p className="font-semibold text-ink">{user?.name}</p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-ink mb-2">Votre note</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <button
              key={i}
              type="button"
              onMouseEnter={() => setHoverRating(i)}
              onMouseLeave={() => setHoverRating(0)}
              onClick={() => setRating(i)}
              className="p-0.5"
            >
              <Star
                size={28}
                className={
                  i <= (hoverRating || rating)
                    ? "fill-clay text-clay transition-all"
                    : "fill-sand-dark text-sand-dark transition-all"
                }
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-ink mb-2">Titre</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Résumez votre avis"
          required
          className="w-full px-4 py-2.5 rounded-lg bg-cream border border-sand-dark text-sm outline-none focus:border-clay"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-ink mb-2">Commentaire</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Partagez votre expérience..."
          required
          rows={4}
          className="w-full px-4 py-2.5 rounded-lg bg-cream border border-sand-dark text-sm outline-none focus:border-clay resize-none"
        />
      </div>

      <button
        type="submit"
        className="px-6 py-2.5 rounded-full bg-clay text-white font-semibold text-sm hover:bg-clay-dark transition-colors"
      >
        Publier mon avis
      </button>
    </form>
  );
}
