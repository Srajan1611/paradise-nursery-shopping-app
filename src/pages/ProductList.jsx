import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/CartSlice';
import './ProductList.css';

const plantsData = {
  'Air Purifying Plants': [
    { id: 1, name: 'Snake Plant', price: 450, image: 'https://images.unsplash.com/photo-1593482881177-e45f9646b0b8?w=400' },
    { id: 2, name: 'Spider Plant', price: 350, image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400' },
    { id: 3, name: 'Peace Lily', price: 550, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400' },
    { id: 4, name: 'Aloe Vera', price: 300, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400' },
    { id: 5, name: 'Boston Fern', price: 400, image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400' },
    { id: 6, name: 'Rubber Plant', price: 600, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400' },
  ],
  'Flowering Plants': [
    { id: 7, name: 'Rose', price: 500, image: 'https://images.unsplash.com/photo-1518882605630-8eb582cd7332?w=400' },
    { id: 8, name: 'Hibiscus', price: 350, image: 'https://images.unsplash.com/photo-1518882605630-8eb582cd7332?w=400' },
    { id: 9, name: 'Jasmine', price: 400, image: 'https://images.unsplash.com/photo-1518882605630-8eb582cd7332?w=400' },
    { id: 10, name: 'Marigold', price: 250, image: 'https://images.unsplash.com/photo-1518882605630-8eb582cd7332?w=400' },
    { id: 11, name: 'Orchid', price: 800, image: 'https://images.unsplash.com/photo-1518882605630-8eb582cd7332?w=400' },
    { id: 12, name: 'Tulip', price: 450, image: 'https://images.unsplash.com/photo-1518882605630-8eb582cd7332?w=400' },
  ],
  'Succulents': [
    { id: 13, name: 'Echeveria', price: 200, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400' },
    { id: 14, name: 'Aloe', price: 250, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400' },
    { id: 15, name: 'Jade Plant', price: 350, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400' },
    { id: 16, name: 'Sedum', price: 180, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400' },
    { id: 17, name: 'Cactus', price: 220, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400' },
    { id: 18, name: 'Haworthia', price: 280, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400' },
  ],
};

const ProductList = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const isItemInCart = (plantId) => {
    return cartItems.some(item => item.id === plantId);
  };

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));
  };

  return (
    <div className="product-list">
      <div className="product-container">
        <h1 className="product-title">Our Plants Collection</h1>
        {Object.entries(plantsData).map(([category, plants]) => (
          <div key={category} className="category-section">
            <h2 className="category-title">{category}</h2>
            <div className="plants-grid">
              {plants.map((plant) => (
                <div key={plant.id} className="plant-card">
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="plant-image"
                  />
                  <h3 className="plant-name">{plant.name}</h3>
                  <p className="plant-price">₹{plant.price}</p>
                  <button
                    className={`add-to-cart-btn ${isItemInCart(plant.id) ? 'disabled' : ''}`}
                    onClick={() => handleAddToCart(plant)}
                    disabled={isItemInCart(plant.id)}
                  >
                    {isItemInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
