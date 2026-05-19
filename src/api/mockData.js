export const generateRestaurants = (count = 20) => {
  const cuisines = ['Italian', 'Japanese', 'Mexican', 'Thai', 'American', 'Seafood', 'Steakhouses', 'Indian', 'French'];
  const priceRanges = ['$', '$$', '$$$', '$$$$'];
  const names = [
    'The Gourmet Kitchen', 'Sushi Master', 'Taco Fiesta', 'Spicy Thai', 'Burger Joint',
    'Ocean Seafood', 'Prime Steakhouse', 'Curry House', 'Le Petit Bistro', 'Pasta Paradise',
    'Ramen Express', 'Burrito Loco', 'Pad Thai Central', 'Diner 54', 'Catch of the Day',
    'Grill Marks', 'Spice Route', 'Cafe de Paris', 'Pizza Napoli', 'Sushi Zen'
  ];

  const restaurants = [];
  for (let i = 0; i < count; i++) {
    const cuisine = cuisines[Math.floor(Math.random() * cuisines.length)];
    const price = priceRanges[Math.floor(Math.random() * priceRanges.length)];
    const rating = (Math.random() * 2 + 3).toFixed(1); // 3.0 to 5.0
    const isOpen = Math.random() > 0.3; // 70% open
    
    // Generate photos
    const photos = [];
    for (let j = 0; j < 3; j++) {
       photos.push(`https://picsum.photos/seed/${i * 10 + j}/400/300`);
    }

    restaurants.push({
      id: `rest_${i}`,
      name: names[i % names.length] + (i >= names.length ? ` ${i + 1}` : ''),
      categories: [cuisine],
      rating: parseFloat(rating),
      priceRange: price,
      isOpen: isOpen,
      photos: photos,
      address: `${Math.floor(Math.random() * 1000) + 1} Main St, Cityville, State 12345`,
      description: `Experience the best ${cuisine} cuisine in town. We offer a wide variety of dishes made from fresh ingredients.`,
      reviews: generateReviews(Math.floor(Math.random() * 5) + 3)
    });
  }
  return restaurants;
};

const generateReviews = (count) => {
  const reviewers = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry'];
  const comments = [
    'Amazing food!', 'Great service, highly recommend.', 'The ambiance was lovely, but food was okay.',
    'Best place ever! Will come back.', 'A bit overpriced for the quality.', 'Authentic flavors, loved it.',
    'Friendly staff and delicious meals.', 'Could be better, maybe next time.'
  ];

  const reviews = [];
  for (let i = 0; i < count; i++) {
    const rating = Math.floor(Math.random() * 3) + 3; // 3 to 5
    reviews.push({
      id: `rev_${Math.random().toString(36).substring(2, 9)}`,
      name: reviewers[Math.floor(Math.random() * reviewers.length)],
      image: `https://i.pravatar.cc/150?u=${Math.random()}`,
      rating: rating,
      text: comments[Math.floor(Math.random() * comments.length)]
    });
  }
  return reviews;
};

// Simulate API call
export const fetchRestaurants = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateRestaurants(24));
    }, 800); // Simulate network delay
  });
};
