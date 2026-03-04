import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { reviewAPI } from '../services/api';
import toast from 'react-hot-toast';
import { HiStar, HiChat, HiUser } from 'react-icons/hi';

const ReviewSection = ({ salonId }) => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, [salonId]);

  const fetchReviews = async () => {
    try {
      const { data } = await reviewAPI.getBySalon(salonId);
      setReviews(data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      toast.error('Please write a review');
      return;
    }
    setSubmitting(true);
    try {
      await reviewAPI.create({ salonId, rating, comment: comment.trim() });
      toast.success('Review added successfully! ⭐');
      setComment('');
      setRating(5);
      setShowForm(false);
      fetchReviews();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add review');
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating = reviews.length > 0
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  const ratingDist = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
    pct: reviews.length ? Math.round((reviews.filter(r => r.rating === star).length / reviews.length) * 100) : 0,
  }));

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100/80 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 flex items-center">
          <HiChat className="w-6 h-6 mr-2 text-brand-500" />
          Reviews & Ratings
          <span className="ml-2 text-sm font-normal text-gray-400">({reviews.length})</span>
        </h2>
        {user ? (
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary text-sm !py-2 !px-4"
          >
            {showForm ? 'Cancel' : '✍️ Write Review'}
          </button>
        ) : (
          <a href="/login" className="text-sm text-brand-600 hover:text-brand-700 font-medium hover:underline">
            Login to review →
          </a>
        )}
      </div>

      {/* Rating Summary */}
      {reviews.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-6 mb-8 p-5 bg-gradient-to-r from-brand-50/50 to-pink-50/50 rounded-2xl border border-brand-100/30">
          <div className="text-center sm:pr-8 sm:border-r border-brand-100/50">
            <p className="text-5xl font-bold gradient-text">{avgRating}</p>
            <div className="flex justify-center gap-0.5 my-2">
              {[1, 2, 3, 4, 5].map(s => (
                <HiStar key={s} className={`w-5 h-5 ${s <= Math.round(avgRating) ? 'text-yellow-400' : 'text-gray-200'}`} />
              ))}
            </div>
            <p className="text-sm text-gray-500">{reviews.length} reviews</p>
          </div>
          <div className="flex-1 space-y-1.5">
            {ratingDist.map(({ star, count, pct }) => (
              <div key={star} className="flex items-center gap-2 text-sm">
                <span className="w-4 text-gray-500 font-medium">{star}</span>
                <HiStar className="w-3.5 h-3.5 text-yellow-400" />
                <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-yellow-400 to-amber-400 rounded-full transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-8 text-gray-400 text-xs text-right">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Review Form (logged-in users only) */}
      {showForm && user && (
        <form onSubmit={handleSubmit} className="mb-8 p-5 bg-white rounded-2xl border-2 border-brand-200/50 shadow-sm animate-fadeIn">
          <p className="font-semibold text-gray-800 mb-3">Your Review</p>

          {/* Star Selector */}
          <div className="flex items-center gap-1 mb-4">
            <span className="text-sm text-gray-500 mr-2">Rating:</span>
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                type="button"
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                className="transition-transform hover:scale-125"
              >
                <HiStar className={`w-7 h-7 transition-colors ${
                  star <= (hoverRating || rating) ? 'text-yellow-400' : 'text-gray-200'
                }`} />
              </button>
            ))}
            <span className="ml-2 text-sm font-medium text-gray-600">
              {rating === 5 ? 'Excellent' : rating === 4 ? 'Great' : rating === 3 ? 'Good' : rating === 2 ? 'Fair' : 'Poor'}
            </span>
          </div>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your experience with this salon..."
            rows={4}
            required
            className="input-field resize-none mb-4"
          />

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary text-sm !py-2.5 disabled:opacity-50"
            >
              {submitting ? 'Posting...' : 'Post Review'}
            </button>
            <button
              type="button"
              onClick={() => { setShowForm(false); setComment(''); setRating(5); }}
              className="btn-secondary text-sm !py-2.5"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Reviews List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="p-4 rounded-xl border border-gray-100">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full skeleton" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 skeleton rounded w-1/3" />
                  <div className="h-3 skeleton rounded w-full" />
                  <div className="h-3 skeleton rounded w-2/3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="text-center py-10">
          <div className="text-5xl mb-3">💬</div>
          <h3 className="text-lg font-semibold text-gray-700 mb-1">No reviews yet</h3>
          <p className="text-gray-400 text-sm">
            {user ? 'Be the first to review this salon!' : 'Login to be the first reviewer!'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map(review => (
            <div key={review._id} className="p-4 rounded-xl border border-gray-100 hover:border-brand-100 hover:shadow-sm transition-all duration-300 group">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-brand-400 to-pink-400 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                  <span className="text-white font-bold text-sm">
                    {review.userName?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-800 text-sm">{review.userName}</p>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map(s => (
                          <HiStar key={s} className={`w-3.5 h-3.5 ${s <= review.rating ? 'text-yellow-400' : 'text-gray-200'}`} />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-gray-400">{formatDate(review.createdAt)}</span>
                  </div>
                  <p className="text-gray-600 text-sm mt-1.5 leading-relaxed">{review.comment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewSection;
