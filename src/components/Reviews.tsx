import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface Review {
  id: number | string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
  vehicle?: string;
  pinned?: boolean;
}

const PINNED_REVIEWS: Review[] = [
  {
    id: "pin-1",
    name: "Michael T.",
    vehicle: "2023 Porsche 911",
    rating: 5,
    comment:
      "Absolutely phenomenal work. They came to my office, took care of my 911, and the ceramic coating has it looking better than when it rolled off the showroom floor.",
    createdAt: new Date("2025-11-01").toISOString(),
    pinned: true,
  },
  {
    id: "pin-2",
    name: "Sarah J.",
    vehicle: "2021 Tesla Model Y",
    rating: 5,
    comment:
      "The convenience of mobile detailing is great, but the quality of Splash Bros is what keeps me coming back. My white interior looks flawless again.",
    createdAt: new Date("2025-12-10").toISOString(),
    pinned: true,
  },
  {
    id: "pin-3",
    name: "David L.",
    vehicle: "2019 Ford F-150",
    rating: 5,
    comment:
      "Had years of job site dirt inside and out. These guys worked a miracle. The paint correction removed all the swirl marks from automatic washes. Highly recommend.",
    createdAt: new Date("2026-01-22").toISOString(),
    pinned: true,
  },
];

function StarRating({
  value,
  onChange,
  readonly = false,
  size = "md",
}: {
  value: number;
  onChange?: (v: number) => void;
  readonly?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const [hover, setHover] = useState(0);
  const px =
    size === "sm" ? "w-4 h-4" : size === "lg" ? "w-8 h-8" : "w-5 h-5";

  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= (readonly ? value : hover || value);
        return (
          <button
            key={star}
            type="button"
            disabled={readonly}
            onClick={() => !readonly && onChange?.(star)}
            onMouseEnter={() => !readonly && setHover(star)}
            onMouseLeave={() => !readonly && setHover(0)}
            className={readonly ? "cursor-default" : "cursor-pointer"}
            aria-label={`${star} star${star !== 1 ? "s" : ""}`}
          >
            <Star
              className={`${px} transition-colors ${
                filled
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-transparent text-muted-foreground/30"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  const date = new Date(review.createdAt).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.07, 0.5) }}
      className="bg-card border border-border shadow-sm rounded-2xl p-7 flex flex-col gap-3"
    >
      <StarRating value={review.rating} readonly size="sm" />
      <p className="text-foreground/80 italic text-base leading-relaxed flex-1">
        "{review.comment}"
      </p>
      <div className="pt-3 border-t border-border">
        <p className="font-bold text-foreground uppercase tracking-wide text-sm">
          {review.name}
        </p>
        {review.vehicle && (
          <p className="text-xs text-primary mt-0.5">{review.vehicle}</p>
        )}
        {!review.vehicle && (
          <p className="text-xs text-muted-foreground mt-0.5">{date}</p>
        )}
      </div>
    </motion.div>
  );
}

export function Reviews() {
  const [dbReviews, setDbReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  async function fetchReviews() {
    try {
      const res = await fetch("/api/reviews");
      if (res.ok) setDbReviews(await res.json());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchReviews();
  }, []);

  const allReviews = [...PINNED_REVIEWS, ...dbReviews];

  const avgRating =
    allReviews.length > 0
      ? allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
      : 5;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");

    if (!name.trim() || name.trim().length < 2) {
      setFormError("Please enter your name (at least 2 characters).");
      return;
    }
    if (rating === 0) {
      setFormError("Please select a star rating.");
      return;
    }
    if (!comment.trim() || comment.trim().length < 5) {
      setFormError("Please write a short review (at least 5 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          rating,
          comment: comment.trim(),
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setFormError(err.error ?? "Something went wrong. Please try again.");
        return;
      }

      const newReview = await res.json();
      setDbReviews((prev) => [...prev, newReview]);
      setSubmitted(true);
      setName("");
      setRating(0);
      setComment("");
      setShowForm(false);
    } catch {
      setFormError("Network error — please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="reviews" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary text-sm font-bold uppercase tracking-widest mb-3"
          >
            Customer Reviews
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black tracking-tight mb-6"
          >
            What People <span className="text-primary">Say</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3"
          >
            <StarRating value={Math.round(avgRating)} readonly size="md" />
            <span className="text-2xl font-black">{avgRating.toFixed(1)}</span>
            <span className="text-muted-foreground text-sm">
              ({allReviews.length} review{allReviews.length !== 1 ? "s" : ""})
            </span>
          </motion.div>
        </div>

        {/* Review grid */}
        {loading ? (
          <div className="text-center text-muted-foreground py-12">
            Loading reviews…
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {allReviews.map((r, i) => (
              <ReviewCard key={String(r.id)} review={r} index={i} />
            ))}
          </div>
        )}

        {/* Submit CTA / Form */}
        <div className="text-center">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.p
                key="thanks"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-primary font-bold text-lg"
              >
                Thanks for your review! It's live on the site.
              </motion.p>
            ) : showForm ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                onSubmit={handleSubmit}
                className="max-w-lg mx-auto bg-card border border-border shadow-sm rounded-2xl p-8 text-left space-y-5"
              >
                <h3 className="text-lg font-bold uppercase tracking-wide mb-2">
                  Leave a Review
                </h3>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                    Your Name
                  </label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John D."
                    className="rounded-lg h-11 bg-background border-border focus-visible:ring-primary"
                    maxLength={60}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                    Rating
                  </label>
                  <StarRating value={rating} onChange={setRating} size="lg" />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                    Your Review
                  </label>
                  <Textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell others about your experience…"
                    className="rounded-lg min-h-[100px] bg-background border-border focus-visible:ring-primary"
                    maxLength={500}
                  />
                </div>

                {formError && (
                  <p className="text-red-400 text-sm">{formError}</p>
                )}

                <div className="flex gap-3">
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="rounded-full h-11 flex-1 font-bold uppercase tracking-wider"
                  >
                    {submitting ? "Submitting…" : "Submit Review"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-full h-11 font-bold uppercase tracking-wider"
                    onClick={() => {
                      setShowForm(false);
                      setFormError("");
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="cta"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className="text-muted-foreground mb-5">
                  Had a great experience? Let others know.
                </p>
                <Button
                  onClick={() => setShowForm(true)}
                  variant="outline"
                  className="rounded-full h-12 px-8 font-bold uppercase tracking-wider border-primary text-primary hover:bg-primary hover:text-white"
                >
                  Write a Review
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
