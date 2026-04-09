import { useState } from 'react';

function Menu() {
  const [category, setCategory] = useState('traditional');

  // YOUR ORIGINAL TRADITIONAL DATA (UNCHANGED)
  const traditionalItems = [
    { name: "Full Gujarati Thali", price: "₹100", desc: "Pure Swaminarayan style with Sabji, Rotli, Dal & Rice,Papad,Chass" },
    
  ];

  // NEW ORGANIZED CAFE DATA
  const cafeData = {
    "Pizza": [
      { name: "Classic Margherita", price: "₹90", desc: "Pure mozzarella and herbs." },
      { name: "Capsicum Delight", price: "₹90", desc: "Capsicum, tomato,olives, and corn." },
      { name: "Garden Veggie", price: "₹110", desc: "Capsicum, tomato,olives,and corn." },
      { name: "Sweet Corn Delight", price: "₹110", desc: "Capsicum, tomato,olives,and corn." },
      { name: "Baby Corn Feast", price: "₹120", desc: "Capsicum, tomato,olives,and corn." },
      { name: "Mushroom Treat", price: "₹140", desc: "Capsicum, tomato,olives,Mushroom and corn." },
      { name: "The Italian Grand", price: "₹150", desc: "Capsicum, tomato,olives,Mushroom and corn." },

    ],
    "Sandwich": [
      { name: "Veg Grill Sandwich", price: "₹80", desc: "Fresh veggies with house-made chutney." },
      { name: "Cheese Jam Sandwich", price: "₹100", desc: "A sweet and salty classic." }
    ],
    "Burger": [
      { name: "Aloo Tikki Burger", price: "₹60", desc: "Crispy potato patty with mayo." },
      { name: "Maharaja Veg Burger", price: "₹110", desc: "Double patty with extra cheese." }
    ],
    "Maggi": [
      { name: "Masala Maggi", price: "₹50", desc: "The classic vegetable masala." },
      { name: "Cheese Butter Maggi", price: "₹80", desc: "Rich, creamy, and buttery." }
    ],
    "French Fries & Vada Pav": [
      { name: "Classic Vada Pav", price: "₹30", desc: "The original Mumbai street style." },
      { name: "Peri Peri Fries", price: "₹90", desc: "Tossed in spicy peri-peri mix." }
    ]
  };

  return (
    <div className="menu-container">
      {/* TOGGLE BUTTONS */}
      <div className="menu-toggle">
        <button 
          className={category === 'traditional' ? 'active' : ''} 
          onClick={() => setCategory('traditional')}
        >
          Gujarati Traditional
        </button>
        <button 
          className={category === 'cafe' ? 'active' : ''} 
          onClick={() => setCategory('cafe')}
        >
          Cafe & Snacks
        </button>
      </div>

      {/* CONDITIONAL RENDERING */}
      {category === 'traditional' ? (
        <div className="menu-grid">
          {traditionalItems.map((item, index) => (
            <div key={index} className="menu-item">
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
              <span className="price">{item.price}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="cafe-sections">
          {Object.keys(cafeData).map((subCat) => (
            <div key={subCat} className="sub-category">
              <h2 className="sub-title">{subCat}</h2>
              <div className="menu-grid">
                {cafeData[subCat].map((item, index) => (
                  <div key={index} className="menu-item">
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                    <span className="price">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;