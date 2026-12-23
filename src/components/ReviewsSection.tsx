import React from 'react';
import { Star } from 'lucide-react';
import { MOMO_TOURS } from '../data/momoTours';
import { TOUR_REVIEWS } from '../data/reviewsAndFaq';
import { Language, MomoTour } from '../types/tour';

interface ReviewsSectionProps {
  lang: Language;
  onSelectTour: (tour: MomoTour) => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  lang,
  onSelectTour,
}) => {
  return (
    <section
      id="reviews"
      className="bg-zinc-50 border-t border-zinc-200 py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-800 mb-2">
              {lang === 'fr'
                ? 'Retours de Voyageurs au Maroc'
                : 'Verified Guest Highlights'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 text-balance">
              {lang === 'fr'
                ? 'Ce que nos voyageurs apprécient le plus'
                : 'Trusted by Travelers Across Morocco'}
            </h2>
          </div>

          <p className="text-sm font-medium text-zinc-600 tabular-nums">
            {lang === 'fr'
              ? 'Note moyenne 4,9 / 5 · Partenaires locaux vérifiés'
              : '4.9 / 5 average guest rating · Local Moroccan partners'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOUR_REVIEWS.map((review) => {
            const tour = MOMO_TOURS.find((t) => t.id === review.tourId);
            return (
              <article
                key={review.id}
                className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div
                    className="flex items-center gap-1 text-amber-500"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>

                  <p className="text-sm text-zinc-700 leading-relaxed">
                    “{review.quote[lang]}”
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 space-y-1.5">
                  <p className="text-sm font-semibold text-zinc-950">
                    {review.reviewerName}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {review.country[lang]} · {review.dateLabel[lang]}
                  </p>
                  {tour && (
                    <button
                      type="button"
                      onClick={() => onSelectTour(tour)}
                      className="text-xs font-semibold text-blue-800 hover:underline underline-offset-4 cursor-pointer text-left block pt-1"
                    >
                      {tour.title[lang]} →
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
