import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-us">
      <div className="about-container">
        <h1 className="about-title">About Paradise Nursery</h1>
        <div className="about-content">
          <p className="about-description">
            Paradise Nursery is your premier destination for beautiful indoor plants that bring life and tranquility to your home.
          </p>
          <div className="about-mission">
            <h2>Our Mission</h2>
            <p>
              To provide high-quality, healthy plants that enhance your living spaces while promoting a sustainable and green lifestyle.
            </p>
          </div>
          <div className="about-info">
            <h2>About Our Nursery</h2>
            <p>
              Founded with a passion for nature, Paradise Nursery specializes in air-purifying plants, flowering plants, and succulents. 
              Our expert team carefully cultivates each plant to ensure it arrives at your door in perfect condition. 
              We believe that everyone deserves access to nature's beauty, which is why we offer a wide variety of plants suitable for every home and budget.
            </p>
            <p>
              Whether you're a seasoned plant parent or just starting your green journey, our nursery provides the perfect plants to transform your space into a paradise.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
