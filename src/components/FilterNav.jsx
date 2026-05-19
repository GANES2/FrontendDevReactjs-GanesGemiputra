import React from 'react';

const FilterNav = ({ filters, setFilters, categories }) => {
  const handleClear = () => {
    setFilters({
      openNow: false,
      price: '',
      category: ''
    });
  };

  return (
    <div className="filter-nav">
      <div className="filter-left">
        <div className="filter-label">Filter By:</div>
        
        <div className="filter-group">
          <input 
            type="checkbox" 
            id="openNow" 
            checked={filters.openNow}
            onChange={(e) => setFilters({...filters, openNow: e.target.checked})}
          />
          <label htmlFor="openNow">Open Now</label>
        </div>

        <div className="filter-group">
          <select 
            value={filters.price} 
            onChange={(e) => setFilters({...filters, price: e.target.value})}
          >
            <option value="">Price</option>
            <option value="$">$</option>
            <option value="$$">$$</option>
            <option value="$$$">$$$</option>
            <option value="$$$$">$$$$</option>
          </select>
        </div>

        <div className="filter-group">
          <select 
            value={filters.category} 
            onChange={(e) => setFilters({...filters, category: e.target.value})}
          >
            <option value="">Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>
      
      <button className="clear-btn" onClick={handleClear}>
        CLEAR ALL
      </button>
    </div>
  );
};

export default FilterNav;
