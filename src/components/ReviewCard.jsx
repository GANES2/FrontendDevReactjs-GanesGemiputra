import React from 'react';
import { renderStars } from '../utils';

const ReviewCard = ({ review }) => {
  return (
    <div className="review-item">
      <img src={review.image} alt={review.name} className="reviewer-image" />
      <div className="review-content">
        <div className="reviewer-name">{review.name}</div>
        <div className="review-rating">
          {renderStars(review.rating)}
        </div>
        <div className="review-text">{review.text}</div>
      </div>
    </div>
  );
};

export default ReviewCard;
