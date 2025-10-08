import React, { useEffect, useState } from 'react';

const Location = () => {
  const [isVisible, setIsVisible] = useState(false); // For scroll animation

  // Scroll-triggered animation (similar to Menu)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      });
    }, { threshold: 0.1 });

    const locationEl = document.querySelector('#location');
    if (locationEl) {
      observer.observe(locationEl);
    }

    return () => observer.disconnect();
  }, []);

  // Sample restaurant data (customize as needed)
  const restaurantInfo = {
    address: 'Adarsh Castle, 1, Kadri Temple Rd, Mallikatte, Kadri, Mangaluru, Karnataka 575004',
    phone: '+91-9708945321',
    email: 'info@flavorhaven.com',
    hours: [
      'Monday - Friday: 10:00 AM - 10:00 PM',
      'Saturday - Sunday: 9:00 AM - 11:00 PM'
    ],
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2002.8563083937768!2d74.85516643310721!3d12.88001060884226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35a390a905829%3A0x6c676013adeac421!2sAdarsh%20Castle%2C%201%2C%20Kadri%20Temple%20Rd%2C%20Mallikatte%2C%20Kadri%2C%20Mangaluru%2C%20Karnataka%20575004!5e0!3m2!1sen!2sin!4v1759927941501!5m2!1sen!2sin'
  };

  const openGoogleMaps = () => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurantInfo.address)}`, '_blank');
  };

  return (
    <section id="location" className={`location ${isVisible ? 'visible' : 'animate-on-scroll'}`}>
      <div className="container">
        <h2>Our Location</h2>
        <div className="location-content">
          <div className="info">
            <h3>Visit Us</h3>
            <p><strong>Address:</strong> {restaurantInfo.address}</p>
            <p><strong>Phone:</strong> <a href={`tel:${restaurantInfo.phone.replace(/\D/g, '')}`}>{restaurantInfo.phone}</a></p>
            <p><strong>Email:</strong> <a href={`mailto:${restaurantInfo.email}`}>{restaurantInfo.email}</a></p>
            <h4>Hours</h4>
            <ul>
              {restaurantInfo.hours.map((hour, index) => (
                <li key={index}>{hour}</li>
              ))}
            </ul>
            <button onClick={openGoogleMaps} className="map-button">
              Open in Google Maps
            </button>
          </div>
          <div className="map">
            <iframe
              src={restaurantInfo.mapUrl}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant Location Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
