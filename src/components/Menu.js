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
      },
      {
        id: 'vada',
        img: "https://www.chefkunalkapur.com/wp-content/uploads/2021/06/Medu-Vada-1300x867.jpg",
        name: 'Vada ',
        desc: 'Crispy fried lentil doughnuts served with chutney.',
        price: 'Rs.70',
        info: 'Ingredients: Urad dal, spices. High-protein snack. Calories: 200.'
      },
      {
        id: 'upma',
        img: "https://simpleindianmeals.com/wp-content/uploads/2014/02/Rava-Upma.jpg",
        name: 'Upma',
        desc: 'Savory semolina porridge with vegetables and spices.',
        price: 'Rs.90',
        info: 'Ingredients: Semolina, mustard seeds, curry leaves, vegetables. Light and filling. Calories: 180.'
      },
      {
        id: 'pongal',
        img: "https://www.aayisrecipes.com/wp-content/uploads/2006/11/pongal.jpg",
        name: 'Pongal',
        desc: 'Comforting rice and lentil dish with ghee and pepper.',
        price: 'Rs.110',
        info: 'Ingredients: Rice, moong dal, ghee, black pepper. Soothing and nutritious. Calories: 220.'
      },
      {
        id: 'uttapam',
        img: "https://www.healthyalyona.com/wp-content/uploads/2024/10/uttapam-indian-pancakes.jpg",
        name: 'Uttapam',
        desc: 'Thick pancake topped with onions, tomatoes, and chilies.',
        price: 'Rs.130',
        info: 'Ingredients: Fermented rice and urad dal batter, vegetables. Hearty and flavorful. Calories: 250.'
      },
      {
        id: 'rasam',
        img: "https://www.awesomecuisine.com/wp-content/uploads/2008/12/Pudina-Rasam.jpg",
        name: 'Rasam',
        desc: 'Tangy tamarind soup with spices and herbs.',
        price: 'Rs.90',
        info: 'Ingredients: Tamarind, tomatoes, mustard seeds, curry leaves. Aids digestion. Calories: 50.'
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
      },
      {
        id: 'chole',
        img: "https://madhurasrecipe.com/wp-content/uploads/2020/10/Chole-Masala-Marathi-Recipe.jpg",
        name: 'Chole Bhature',
        desc: 'Spicy chickpea curry with fried bread.',
        price: 'Rs.180',
        info: 'Ingredients: Chickpeas, spices, flour. Hearty and filling. Calories: 400.'
      },
      {
        id: 'rajma',
        img: "https://www.kuchpakrahahai.in/wp-content/uploads/2015/09/Rajma-Recipe-Kidney-Beans-Curry-360x360.jpg",
        name: 'Rajma',
        desc: 'Kidney bean curry in rich tomato gravy.',
        price: 'Rs.160',
        info: 'Ingredients: Kidney beans, tomatoes, spices. High in protein and fiber. Calories: 350.'
      },
      {
        id: 'litti-chokha',
        img: "https://static.toiimg.com/thumb/53188495.cms?w=1200&h=900",
        name: 'Litti Chokha',
        desc: 'Stuffed wheat balls with mashed vegetables.',
        price: 'Rs.150',
        info: 'Ingredients: Wheat flour, sattu, potatoes, eggplant. Traditional Bihari dish. Calories: 300.'
      },
      {
        id: 'dal-makhani',
        img: "https://myvegetarianroots.com/wp-content/uploads/2019/12/DSC_0026.jpeg",
        name: 'Dal Makhani',
        desc: 'Creamy black lentils cooked with butter and cream.',
        price: 'Rs.170',
        info: 'Ingredients: Black lentils, kidney beans, butter, cream. Rich and indulgent. Calories: 400.'
      },
      {
        id: 'tandoori-chicken',
        img: "https://www.licious.in/blog/wp-content/uploads/2020/12/Tandoori-Chicken.jpg",
        name: 'Tandoori Chicken',
        desc: 'Spiced grilled chicken marinated in yogurt and spices.',
        price: 'Rs.300',
        info: 'Ingredients: Chicken, yogurt, tandoori spices. High-protein dish. Calories: 350.'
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
      },
      {
        id: 'bhel-puri',
        img: "https://www.masala.tv/wp-content/uploads/2020/05/bhel-puri-548.jpg",
        name: 'Bhel Puri',
        desc: 'Crispy puffed rice with tangy tamarind sauce.',
        price: 'Rs.90',
        info: 'Ingredients: Puffed rice, sev, tamarind chutney, vegetables. Light and crunchy.'
      },
      {
        id: 'vada-pav',
        img: "https://blog.swiggy.com/wp-content/uploads/2024/11/Image-1_mumbai-vada-pav-1024x538.png",
        name: 'Vada Pav',
        desc: 'Spicy potato fritter in a bun with chutneys.',
        price: 'Rs.80',
        info: 'Ingredients: Potato, gram flour, pav, chutneys. Popular Mumbai street food.'
      },
      {
        id: 'sev-puri',
        img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/12/sev-puri-recipe.jpg",
        name: 'sev Puri',
        desc: 'Crispy puris topped with potatoes, onions, and sev.',
        price: 'Rs.90',
        info: 'Ingredients: Semolina puris, potatoes, onions, sev, chutneys. Savory and crunchy.'
      },
      {
        id: 'masala-puri',
        img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/masala-puri-chaat-recipe.jpg",
        name: 'Masala Puri',
        desc: 'Crispy puris topped with potatoes, onions, and sev.',
        price: 'Rs.90',
        info: 'Ingredients: Semolina puris, potatoes, onions, sev, chutneys. Savory and crunchy.'
      },
      {
        id: 'dahi-puri',
        img: "https://www.ohmyveg.co.uk/wp-content/uploads/2023/07/Dahi-Puri-scaled-e1722868340935.jpg",
        name: 'Dahi Puri',
        desc: 'Crispy puris topped with potatoes, onions, and sev.',
        price: 'Rs.90',
        info: 'Ingredients: Semolina puris, potatoes, onions, sev, chutneys. Savory and crunchy.'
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
      },
      {
        id: 'lemonade',
        img: "https://www.nestandglow.com/wp-content/uploads/2017/07/apple-cider-vinegar-lemonade-735x613.jpg",
        name: 'Lemonade',
        desc: 'Classic lemonade with a minty twist.',
        price: 'Rs.70',
        info: 'Ingredients: Fresh lemons, mint, sugar. Refreshing and cooling. Perfect for hot days.'
      },
      {
        id: 'orange-juice',
        img: "https://t3.ftcdn.net/jpg/00/74/17/32/360_F_74173277_zJV3IktkJX8jfJ6KNbotZmGXgAkw2Yes.jpg", 
        name: 'Orange Juice',
        desc: 'Freshly squeezed orange juice.',
        price: 'Rs.90',
        info: 'Ingredients: Fresh oranges. High in vitamin C. No added sugar.'
      },
      {
        id: 'pomegranate-juice',
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMRUPHFbOMU5yaRM0a9BB7d85U_hUkG5qS2A&s",
        name: 'Pomegranate Juice',
        desc: 'Rich and tangy pomegranate juice.',
        price: 'Rs.120',
        info: 'Ingredients: Fresh pomegranates. Antioxidant-rich. Boosts immunity.'
      },
      {
        id: 'carrot-juice',
        img: "https://vaya.in/recipes/wp-content/uploads/2018/05/Carrot-Juice.jpg", 
        name: 'Carrot Juice',
        desc: 'Sweet and earthy carrot juice.',
        price: 'Rs.90',
        info: 'Ingredients: Fresh carrots. High in beta-carotene. Good for vision and skin.'
      },
      {
        id: 'Lassi',
        img: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/lassi.webp?updatedAt=1727160757587",
        name: 'Lassi',
        desc: 'Traditional yogurt-based drink, sweet or salty.',
        price: 'Rs.80',
        info: 'Ingredients: Yogurt, water, spices/sugar. Aids digestion. Cooling and refreshing.'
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
