import React, { useState, useEffect } from 'react';

const Menu = () => {
  const [activeDishes, setActiveDishes] = useState({}); // Track open/closed dishes
  const [visibleCategories, setVisibleCategories] = useState({}); // For scroll animations

  // Toggle dish info on click
  const toggleInfo = (dishId) => {
    setActiveDishes(prev => ({
      ...prev,
      [dishId]: !prev[dishId]
    }));
  };

  // Data for all categories (expand as needed)
  const menuData = {
    south: [
      {
        id: 'idli',
        img: "https://cdn.pixabay.com/photo/2017/06/16/11/38/breakfast-2408818_1280.jpg",
        name: 'Idli',
        desc: 'Soft steamed rice cakes served with sambar and chutney.',
        price: 'Rs.80',
        info: 'Ingredients: Fermented rice and urad dal batter. Nutritious and light. Calories: 150.'
      },
      {
        id: 'dosa',
        img: "https://img.freepik.com/free-photo/delicious-indian-dosa-composition_23-2149086051.jpg",
        name: 'Masala Dosa',
        desc: 'Crispy crepe filled with spiced potatoes.',
        price: 'Rs.150',
        info: 'Ingredients: Rice, urad dal, potatoes, spices. Gluten-free. Serves 1-2.'
      },
      {
        id: 'sambar',
        img: "https://www.cubesnjuliennes.com/wp-content/uploads/2021/01/South-Indian-Sambar-Recipe.jpg",
        name: 'Sambar',
        desc: 'Lentil-based vegetable stew with tamarind flavor.',
        price: 'Rs.100',
        info: 'Ingredients: Toor dal, vegetables, tamarind, spices. Rich in protein and fiber.'
      }
    ],
    north: [
      {
        id: 'butter-chicken',
        img: "https://www.simplyrecipes.com/thmb/LYwosfrO2cGCT2_bGS5wIeHRnd8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/__opt__aboutcom__coeus__resources__content_migration__simply_recipes__uploads__2019__01__Butter-Chicken-LEAD-1-f8a0cd09ea9442ce93651887f164db03.jpg",
        name: 'Butter Chicken',
        desc: 'Tender chicken in creamy tomato gravy.',
        price: 'Rs.250',
        info: 'Ingredients: Chicken, butter, tomatoes, cream. Mild flavor. Served with naan. Calories: 450.'
      },
      {
        id: 'naan',
        img: "https://cdn.tasteatlas.com/images/dishes/bb78aadeae4e4a1c87b3843d8120aa9a.jpg",
        name: 'Garlic Naan',
        desc: 'Soft tandoor-baked bread with garlic.',
        price: 'Rs.60',
        info: 'Ingredients: Flour, yeast, garlic. Freshly baked. Vegetarian. Pairs well with curries.'
      },
      {
        id: 'paneer-tikka',
        img: "https://www.cookingcarnival.com/wp-content/uploads/2021/07/Hariyali-Paneer-Tikka-4.jpg",
        name: 'Paneer Tikka',
        desc: 'Grilled cottage cheese cubes with spices.',
        price: 'Rs.200',
        info: 'Ingredients: Paneer, yogurt, spices, bell peppers. High-protein vegetarian starter.'
      }
    ],
    snacks: [
      {
        id: 'samosa',
        img: "https://www.pureindianfoods.com/cdn/shop/articles/indian-samosas-recipe.webp?v=1728682315",
        name: 'Vegetable Samosa',
        desc: 'Crispy pastry with spiced potatoes and peas.',
        price: 'Rs.50',
        info: 'Ingredients: Flour, potatoes, peas, cumin. 2 pieces. Vegan option.'
      },
      {
        id: 'pakora',
        img: "https://www.indianveggiedelight.com/wp-content/uploads/2020/02/air-fryer-onion-pakoda-featured.jpg",
        name: 'Onion Pakora',
        desc: 'Fritters with gram flour and onions.',
        price: 'Rs.70',
        info: 'Ingredients: Gram flour, onions, spices. Deep-fried. Crispy snack.'
      },
      {
        id: 'chaat',
        img: "https://t3.ftcdn.net/jpg/04/94/92/18/360_F_494921881_UCVG7kgihpMUbbDC5VxuufeI7B5TQBr0.jpg",
        name: 'Pani Puri',
        desc: 'Hollow puris filled with spicy water and chickpeas.',
        price: 'Rs.100',
        info: 'Ingredients: Semolina puris, tamarind water, chickpeas. 6 pieces. Tangy and spicy.'
      }
    
    ],
    juices: [
      {
        id: 'mango-juice',
        img: "https://vaya.in/recipes/wp-content/uploads/2018/02/mango-frooti.jpg",
        name: 'Mango Juice',
        desc: 'Fresh blended mango with a hint of lime.',
        price: 'Rs.100',
        info: 'Ingredients: Ripe mangoes, lime. 100% natural, no added sugar. Vitamin-rich.'
      },
      {
        id: 'watermelon-juice',
        img: "https://static.vecteezy.com/system/resources/thumbnails/030/210/583/small/of-a-watermelon-juice-isolated-on-flat-black-background-generative-ai-photo.jpg",
        name: 'Watermelon Juice',
        desc: 'Refreshing watermelon blended fresh.',
        price: 'Rs.90',
        info: 'Ingredients: Watermelon, mint. Hydrating and low-calorie. Seasonal special.'
      },
      {
        id: 'sugarcane-juice',
        img: "https://juicernet.com//wp-content/uploads/2022/08/sFw1zSLlqpVbvFytZQWdmkniIuBZzXLW1659961246-scaled.jpeg",
        name: 'Sugarcane Juice',
        desc: 'Sweet juice extracted from fresh sugarcane.',
        price: 'Rs.80',
        info: 'Ingredients: Fresh sugarcane. Natural sweetness. Rich in antioxidants and iron.'
      }
    ]
  };

  // Scroll animation for categories (triggers when in view)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisibleCategories(prev => ({
            ...prev,
            [entry.target.id]: true
          }));
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.category').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const renderCategory = (categoryKey, title, id) => (
    <div id={id} key={categoryKey} className={`category ${visibleCategories[id] ? 'visible' : 'animate-on-scroll'}`}>
      <h3>{title}</h3>
      <div className="dishes">
        {menuData[categoryKey].map(dish => (
          <div
            key={dish.id}
            className={`dish ${activeDishes[dish.id] ? 'active' : ''}`}
            onClick={() => toggleInfo(dish.id)}
          >
            <img src={dish.img} alt={dish.name} />
            <h4>{dish.name}</h4>
            <p>{dish.desc}</p>
            <div className="price">{dish.price}</div>
            <div className="dish-info">
              <p><strong>Ingredients:</strong> {dish.info}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="menu" className="menu">
      <div className="container">
        <h2>Our Menu</h2>
        {renderCategory('south', 'South Indian Delights', 'south')}
        {renderCategory('north', 'North Indian Favorites', 'north')}
        {renderCategory('snacks', 'Snacks', 'snacks')}
        {renderCategory('juices', 'Fresh Juices', 'juices')}
      </div>
    </section>
  );
};

export default Menu;
