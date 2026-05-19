import React, { useState, useEffect, useMemo } from 'react';
import Header from '../components/Header';
import FilterNav from '../components/FilterNav';
import RestaurantCard from '../components/RestaurantCard';
import { fetchRestaurants } from '../api/mockData';

const HomePage = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(8);
  const [filters, setFilters] = useState({
    openNow: false,
    price: '',
    category: ''
  });

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const data = await fetchRestaurants();
        setRestaurants(data);
      } catch (error) {
        console.error("Failed to fetch restaurants", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []); // Only fetch on mount since it's mock, but conceptually category could be server-side

  // "Categories/Cuisines (server side search filter)" - simulating server side search by filtering the whole dataset
  // In reality, this would trigger a re-fetch, but for this mock we just filter the all data.
  // "Open now (client side filter)", "Price (client side filter)"
  
  const filteredRestaurants = useMemo(() => {
    return restaurants.filter(restaurant => {
      if (filters.openNow && !restaurant.isOpen) return false;
      if (filters.price && restaurant.priceRange !== filters.price) return false;
      if (filters.category && !restaurant.categories.includes(filters.category)) return false;
      return true;
    });
  }, [restaurants, filters]);

  const categories = useMemo(() => {
    const cats = new Set();
    restaurants.forEach(r => r.categories.forEach(c => cats.add(c)));
    return Array.from(cats).sort();
  }, [restaurants]);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 8);
  };

  if (loading) {
    return (
      <div className="container">
        <Header />
        <div className="loader-container">
          <div className="loader"></div>
        </div>
      </div>
    );
  }

  const visibleRestaurants = filteredRestaurants.slice(0, visibleCount);
  const hasMore = visibleCount < filteredRestaurants.length;

  return (
    <div className="container">
      <Header />
      <FilterNav 
        filters={filters} 
        setFilters={setFilters} 
        categories={categories}
      />
      
      <h2 className="restaurants-title">All Restaurants</h2>
      
      {filteredRestaurants.length === 0 ? (
        <p>No restaurants found matching your criteria.</p>
      ) : (
        <>
          <div className="restaurants-grid">
            {visibleRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
          
          {hasMore && (
            <div className="load-more-container">
              <button className="btn-outline" onClick={handleLoadMore}>
                LOAD MORE
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default HomePage;
