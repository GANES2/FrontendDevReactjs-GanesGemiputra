import React from 'react';
import { Star, StarHalf } from 'lucide-react';

export const renderStars = (rating) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars.push(<Star key={i} size={14} className="star" fill="currentColor" />);
    } else if (i === fullStars && hasHalfStar) {
      stars.push(<StarHalf key={i} size={14} className="star" fill="currentColor" />);
    } else {
      stars.push(<Star key={i} size={14} className="star-empty" fill="none" />);
    }
  }
  return stars;
};
