import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchRestaurants } from '../api/mockData';
import ReviewCard from '../components/ReviewCard';
import { renderStars } from '../utils';
import { ArrowLeft, Map as MapIcon } from 'lucide-react';

const DetailPage = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRestaurant = async () => {
      setLoading(true);
      try {
        const allData = await fetchRestaurants();
        const found = allData.find(r => r.id === id);
        setRestaurant(found);
      } catch (error) {
        console.error("Failed to load restaurant details", error);
      } finally {
        setLoading(false);
      }
    };
    
    loadRestaurant();
  }, [id]);

  if (loading) {
    return (
      <div className="container">
        <div className="loader-container">
          <div className="loader"></div>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="container">
        <div className="detail-header">
          <Link to="/" className="back-btn"><ArrowLeft size={16} /> Back to Restaurants</Link>
          <h2>Restaurant not found</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="detail-header">
        <Link to="/" className="back-btn"><ArrowLeft size={16} /> Back to Restaurants</Link>
        <h1 className="header-title">{restaurant.name}</h1>
        <div className="card-rating" style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>
          {renderStars(restaurant.rating)} <span style={{ marginLeft: '0.5rem', color: 'var(--text-secondary)', fontSize: '1rem' }}>{restaurant.rating} Rating</span>
        </div>
        <p className="header-desc">{restaurant.description}</p>
        <p className="header-desc"><strong>Address:</strong> {restaurant.address}</p>
      </div>

      <div className="detail-map">
        {/* Placeholder for a map */}
        <div style={{ textAlign: 'center' }}>
          <MapIcon size={48} style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }} />
          <p>Map View (Optional)</p>
          <p style={{ fontSize: '0.875rem' }}>{restaurant.address}</p>
        </div>
      </div>

      <div className="reviews-section">
        <h3 className="reviews-title">Customer Reviews</h3>
        <div className="reviews-list">
          {restaurant.reviews && restaurant.reviews.length > 0 ? (
            restaurant.reviews.map(review => (
              <ReviewCard key={review.id} review={review} />
            ))
          ) : (
            <p>No reviews yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
