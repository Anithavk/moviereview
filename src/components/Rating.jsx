import { useState, useEffect } from "react";

export default function StarRating({ movieId }) {
  const [rating, setRating] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem(`rating-${movieId}`);
    if (saved) setRating(Number(saved));
  }, [movieId]);

  const handleRate = (val) => {
    setRating(val);
    localStorage.setItem(`rating-${movieId}`, val);
  };

  return (
    <div className="mt-4">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`cursor-pointer text-2xl ${
            star <= rating ? "text-yellow-500" : "text-gray-400"
          }`}
          onClick={() => handleRate(star)}
        >
          ★
        </span>
      ))}
    </div>
  );
}
