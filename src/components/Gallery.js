import React, { useState, useEffect } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css'; // Required CSS for lightbox

const Gallery = () => {
  const [isVisible, setIsVisible] = useState(false); // For scroll animation
  const [activeCategory, setActiveCategory] = useState('food'); // Default: Food
  const [lightboxOpen, setLighboxOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0); // For lightbox navigation

  // Scroll-triggered animation (matches other sections)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      });
    }, { threshold: 0.1 });

    const galleryEl = document.querySelector('#gallery');
    if (galleryEl) {
      observer.observe(galleryEl);
    }

    return () => observer.disconnect();
  }, []);

  // Gallery data: Images by category (URLs from Unsplash; add more as needed)
  const galleryData = {
    food: [
      { src: 'https://t3.ftcdn.net/jpg/06/01/41/68/360_F_601416862_AfYdeefqT1kGqWTx1DZCsJZVzYIDFzPR.jpg', alt: 'Butter Chicken Dish' },
      { src: 'https://media.istockphoto.com/id/1364757902/photo/crispy-crepes-made-of-barnyard-millets-and-lentils-commonly-known-as-barnyard-millet-ghee.jpg?s=612x612&w=0&k=20&c=OujKblDoHPThj7fcxLL1FBfzRNlHK6ZwNYVXnqDhDBU=', alt: 'Crispy Dosa' },
      { src: 'https://orders.popskitchen.in/storage/2024/09/image-358.png', alt: 'Paneer Tikka' },
      { src: 'https://t4.ftcdn.net/jpg/02/25/73/97/360_F_225739755_KDAnE7HIBzYfzHImvgojaVARAd2LLrZW.jpg', alt: 'Vegetable Samosa' },
      { src: 'https://t4.ftcdn.net/jpg/04/39/31/29/360_F_439312935_lxOEQSqasYc5GeyHKgYJXWCIFm8gmQUN.jpg', alt: 'Idli with Sambar' },
      { src: 'https://t4.ftcdn.net/jpg/02/52/31/93/360_F_252319323_I4hRMLLqmAs2SF6OcSOF5AFlWhMVGbgP.jpg', alt: 'Garlic Naan' }
    ],
    ambience: [
      { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop', alt: 'Cozy Restaurant Interior' },
      { src: 'https://plus.unsplash.com/premium_photo-1670984939638-01d1854a5d12?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmVzdGF1cmFudCUyMHRhYmxlfGVufDB8fDB8fHww', alt: 'Elegant Dining Table' },
      { src: 'https://media.istockphoto.com/id/1404885159/photo/view-of-tripod-lamp-in-a-cozy-living-room-spending-warm-light.jpg?s=612x612&w=0&k=20&c=ATuSmWvftFaXE_KS5Hiz5b3kBYw81LsllciNcJKUwXY=', alt: 'Warm Lighting Ambience' },
      { src: 'https://media.istockphoto.com/id/1073455468/photo/view-inside-a-bar-no-people.jpg?s=612x612&w=0&k=20&c=srhxpa6pmgfoYZvLyH6Qj7zu7_yoVYwfr8QyjI7frKw=', alt: 'Bar Area' },
      { src: 'https://media.istockphoto.com/id/1490741955/photo/luxury-resort-hotel-restaurant-tables.jpg?s=612x612&w=0&k=20&c=WSsqJrtYKdRrCBCAoUz0W8OgIpkAPY_jXhXcQbsDlF4=', alt: 'Outdoor Seating' },
      { src: 'https://media.istockphoto.com/id/1211547141/photo/modern-restaurant-interior-design.jpg?s=612x612&w=0&k=20&c=CvJmHwNNwfFzVjj1_cX9scwYsl4mnVO8XFPi0LQMTsw=', alt: 'Modern Decor' }
    ],
    events: [
      { src: 'https://media.istockphoto.com/id/590034882/photo/restaurant-table-with-food.jpg?s=612x612&w=0&k=20&c=ZgVIAKS1s10FiQBLvmmgHXSwoLvMHWa7K4Tla8JZcmI=', alt: 'Wedding Celebration' },
      { src: 'https://media.istockphoto.com/id/1368500056/photo/group-of-friends-singing-happy-birthday-to-a-woman-at-a-restaurant.jpg?s=612x612&w=0&k=20&c=0-O1PxD5zeIwXOyjn9QqZqj1Ju6XBONk33a8VyIpSEc=', alt: 'Birthday Party' },
      { src: 'https://media.istockphoto.com/id/1438213571/photo/new-business-agreement.jpg?s=612x612&w=0&k=20&c=QktBBABJs04agjHBS5xCodyjoDgqoho6wwQitJ8z66I=', alt: 'Corporate Event' },
      { src: 'https://media.istockphoto.com/id/985600914/photo/man-standing-in-the-night-club-with-a-guitar-in-his-hands.jpg?s=612x612&w=0&k=20&c=sHNVlzicE_vuBLiVX5C8gJu3kENWqNbjBCrTafSXEEs=', alt: 'Live Music Night' },
      { src: 'https://media.istockphoto.com/id/1054319798/photo/group-of-happy-friends-having-breakfast-in-the-restaurant.jpg?s=612x612&w=0&k=20&c=rdb2gaIzr5n2eZthvK1B73LQa3yapubVD2AM_-SF50o=', alt: 'Festival Gathering' },
      { src: 'https://media.istockphoto.com/id/2196163507/photo/elegant-dining-setup-with-candles-at-night-in-a-stylish-restaurant.jpg?s=612x612&w=0&k=20&c=1nA14KGZSY31fuBf3JDxI1lKPr7g49DKfsNOdfPgC0Y=', alt: 'Private Dinner Event' }
    ]
  };

  // Get current category images
  const currentImages = galleryData[activeCategory] || galleryData.food;
  const allImages = Object.values(galleryData).flat(); // For lightbox navigation across all

  // Handle category filter
  const handleCategoryClick = (category) => {
    setActiveCategory(category);
  };

  // Open lightbox on image click
  const openLightbox = (index) => {
    setPhotoIndex(index);
    setLighboxOpen(true);
  };

  return (
    <section id="gallery" className={`gallery ${isVisible ? 'visible' : 'animate-on-scroll'}`}>
      <div className="container">
        <h2>Gallery</h2>
        <div className="gallery-categories">
          <button
            className={activeCategory === 'food' ? 'active' : ''}
            onClick={() => handleCategoryClick('food')}
          >
            Food
          </button>
          <button
            className={activeCategory === 'ambience' ? 'active' : ''}
            onClick={() => handleCategoryClick('ambience')}
          >
            Ambience
          </button>
          <button
            className={activeCategory === 'events' ? 'active' : ''}
            onClick={() => handleCategoryClick('events')}
          >
            Events
          </button>
        </div>
        <div className="gallery-grid">
          {currentImages.map((image, index) => (
            <div key={index} className="gallery-item" onClick={() => openLightbox(index)}>
              <img src={image.src} alt={image.alt} loading="lazy" />
              <div className="overlay">
                <span>Click to Enlarge</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <Lightbox
          mainSrc={allImages[photoIndex]?.src}
          nextSrc={allImages[(photoIndex + 1) % allImages.length]?.src}
          prevSrc={allImages[(photoIndex + allImages.length - 1) % allImages.length]?.src}
          onCloseRequest={() => setLighboxOpen(false)}
          onMovePrevRequest={() => setPhotoIndex((photoIndex + allImages.length - 1) % allImages.length)}
          onMoveNextRequest={() => setPhotoIndex((photoIndex + 1) % allImages.length)}
          imageTitle={allImages[photoIndex]?.alt}
          imageCaption={`Flavor Haven - ${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} Gallery`}
        />
      )}
    </section>
  );
};

export default Gallery;
