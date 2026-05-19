import React from 'react';
import { Link } from 'react-router-dom';
import { renderStars } from '../utils';

const RestaurantCard = ({ restaurant }) => {
  return (
    <div className="restaurant-card">
      <div className="card-image-container">
        <img 
          src={restaurant.photos[0] || 'https://via.placeholder.com/400x300'} 
          alt={restaurant.name} 
          className="card-image" 
        />
      </div>
      <div className="card-content">
        <h3 className="card-title" title={restaurant.name}>{restaurant.name}</h3>
        <div className="card-rating">
          {renderStars(restaurant.rating)}
        </div>
        <div className="card-meta">
          <div className="category-price">
            {restaurant.categories[0]} • {restaurant.priceRange}
          </div>
          <div className={`status ${restaurant.isOpen ? 'status-open' : 'status-closed'}`}>
            <div className="status-dot"></div>
            {restaurant.isOpen ? 'OPEN NOW' : 'CLOSED'}
          </div>
        </div>
        <Link to={`/detail/${restaurant.id}`} className="btn-learn-more">
          LEARN MORE
        </Link>
      </div>
    </div>
  );
};

export default RestaurantCard;
