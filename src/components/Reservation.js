import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

const Reservations = () => {
  const [isVisible, setIsVisible] = useState(false); // For scroll animation
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    partySize: '',
    date: '',
    time: '',
    requests: ''
  });
  const [submitStatus, setSubmitStatus] = useState(''); // For success/error messages

  // Scroll-triggered animation (similar to Location/Menu)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      });
    }, { threshold: 0.1 });

    const reservationsEl = document.querySelector('#reservations');
    if (reservationsEl) {
      observer.observe(reservationsEl);
      emailjs.init('vHPNWHdPEOfXTx_yc');
    }

    return () => observer.disconnect();
  }, []);

  // Restaurant contact data (reuse from Location for consistency)
  const contactInfo = {
    phone: '+91-9708945321',
    email: 'reservations@flavorhaven.com',
    hours: 'Available: Mon-Sun, 9 AM - 11 PM'
  };

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission (placeholder: logs to console; integrate EmailJS below)
const handleSubmit = async (e) => {
     e.preventDefault();
       try {
         await emailjs.send('service_i4yep5a', 'template_oz3t7nt', formData);
         setSubmitStatus('Thank you! Your reservation has been emailed. We\'ll confirm soon.');
       } catch (error) {
         setSubmitStatus('Error sending request. Please call us.');
         console.error('EmailJS error:', error);
       }
       setFormData({ name: '', email: '', phone: '', partySize: '', date: '', time: '', requests: '' });
     };
     

  return (
    <section id="reservations" className={`reservations ${isVisible ? 'visible' : 'animate-on-scroll'}`}>
      <div className="container">
        <h2>Make a Reservation</h2>
        <div className="reservations-content">
          <div className="booking-form">
            <h3>Book Online</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name *"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email *"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone *"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <select name="partySize" value={formData.partySize} onChange={handleChange} required>
                    <option value="">Party Size *</option>
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="3-4">3-4 People</option>
                    <option value="5-6">5-6 People</option>
                    <option value="7+">7+ People</option>
                  </select>
                </div>
                <div className="form-group">
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]} // No past dates
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <textarea
                  name="requests"
                  placeholder="Special Requests (e.g., dietary needs, occasion)"
                  value={formData.requests}
                  onChange={handleChange}
                  rows="3"
                ></textarea>
              </div>
              <button type="submit" className="submit-btn">Submit Reservation</button>
              {submitStatus && <p className="submit-message">{submitStatus}</p>}
            </form>
          </div>
          <div className="integrations">
  <h3>Quick Booking Options</h3>
  <div className="integration-buttons">
    {/* OpenTable - Left */}
    <div className="opentable-widget">
      <h4>Book via OpenTable</h4> {/* New: Semantic heading */}
      <iframe
        src="https://www.opentable.com/widget/reservation/loader?rid=123456&theme=1&domain=com&language=en" // Placeholder: Replace with your real rid
        width="100%"
        height="250" // Matches CSS
        frameBorder="0"
        title="OpenTable Reservations Widget"
        loading="lazy" // Performance boost
      ></iframe>
      <p><em>Don't see availability? <a href="https://www.opentable.com/r/flavor-haven-flavor-city" target="_blank" rel="noopener noreferrer">Visit OpenTable</a></em></p>
    </div>
    {/* Google - Right */}
    <div className="google-res">
      <h4>Book via Google</h4> {/* New: Semantic heading */}
      <a href="https://g.page/flavor-haven/bookings?gm" target="_blank" rel="noopener noreferrer" className="google-btn">
        Reserve on Google
      </a>
      <p><em>Setup your Google Business Profile for direct bookings.</em></p>
    </div>
  </div>
  {/* Phone contact remains unchanged */}
  <div className="phone-contact">
    <h4>Phone Reservations</h4>
    <p><strong>Call Us:</strong> <a href={`tel:${contactInfo.phone.replace(/\D/g, '')}`}>{contactInfo.phone}</a></p>
    <p><strong>Email:</strong> <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></p>
    <p><strong>Hours:</strong> {contactInfo.hours}</p>
    <p>Walk-ins welcome, but reservations recommended for parties over 4.</p>
  </div>
</div>

        </div>
      </div>
    </section>
  );
};

export default Reservations;
