import React, { useState, useEffect } from 'react';
import { 
  Coffee, 
  Sparkles, 
  Star, 
  ShoppingBag, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  Menu, 
  X, 
  MapPin, 
  Phone, 
  Clock, 
  Mail, 
  Send, 
  Award,
  ChevronRight
} from 'lucide-react';
import { MENU_ITEMS, CATEGORIES, COMBOS } from './data/menu';
import './App.css';

function App() {
  // Navigation & UI state
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  
  // Menu filter state
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Hero Showcase state
  const [activeShowcaseTab, setActiveShowcaseTab] = useState('tea-coffee');
  
  // Shopping Cart state: [{ item, quantity }]
  const [cart, setCart] = useState([]);
  
  // Checkout form state
  const [orderType, setOrderType] = useState('takeaway'); // 'takeaway' | 'dinein' | 'delivery'
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  
  // Contact Form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactStatus, setContactStatus] = useState('');

  // Handle header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hero showcase items mapping
  const showcaseItems = {
    'tea-coffee': MENU_ITEMS.find(item => item.id === 1),    // Dum Tea
    'avil-milk': MENU_ITEMS.find(item => item.id === 9),     // Royal Avil Milk
    'mojitos': MENU_ITEMS.find(item => item.id === 14),      // Mint Lime Mojito
    'burgers': MENU_ITEMS.find(item => item.id === 20),      // Zinger Burger
  };

  // Cart operations
  const addToCart = (item) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.item.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) => 
          cartItem.item.id === item.id 
            ? { ...cartItem, quantity: cartItem.quantity + 1 } 
            : cartItem
        );
      }
      return [...prevCart, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCart((prevCart) => prevCart.filter((cartItem) => cartItem.item.id !== itemId));
  };

  const updateQuantity = (itemId, change) => {
    setCart((prevCart) => {
      return prevCart.map((cartItem) => {
        if (cartItem.item.id === itemId) {
          const newQty = cartItem.quantity + change;
          return newQty > 0 ? { ...cartItem, quantity: newQty } : null;
        }
        return cartItem;
      }).filter(Boolean);
    });
  };

  const addComboToCart = (combo) => {
    // Generate a temporary item-like structure for the combo
    const comboItem = {
      id: `combo-${combo.id}`,
      name: combo.name,
      price: combo.price,
      image: combo.id === 'c1' ? '/images/tea.png' : combo.id === 'c2' ? '/images/burger.png' : '/images/avil_milk.png',
      isVeg: combo.id !== 'c2',
      description: combo.description,
      category: 'combo'
    };
    addToCart(comboItem);
    setCartOpen(true);
  };

  const getCartTotal = () => {
    return cart.reduce((total, cartItem) => total + (cartItem.item.price * cartItem.quantity), 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, cartItem) => count + cartItem.quantity, 0);
  };

  // WhatsApp Order Submission
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!customerName || !customerPhone) {
      alert("Please enter your name and phone number to order.");
      return;
    }

    const itemsText = cart.map(cartItem => 
      `- ${cartItem.quantity} x ${cartItem.item.name} (₹${cartItem.item.price * cartItem.quantity})`
    ).join('\n');

    const subtotal = getCartTotal();
    const deliveryCharge = orderType === 'delivery' ? 15 : 0;
    const total = subtotal + deliveryCharge;

    let orderInfoText = '';
    if (orderType === 'dinein') {
      orderInfoText = `🍽️ *Dine-in Order*\n📍 *Table Number:* ${tableNumber || 'Not specified'}`;
    } else if (orderType === 'delivery') {
      orderInfoText = `🛵 *Home Delivery Order*\n📍 *Delivery Address:* ${deliveryAddress || 'Not specified'}\n🚚 *Delivery Charge:* ₹15`;
    } else {
      orderInfoText = `🛍️ *Takeaway Order* (Self Pickup)`;
    }

    const message = `*☕ SHAI SOUQ RESTO CAFE ORDER* ☕\n` +
      `---------------------------------------------\n` +
      `👤 *Customer Name:* ${customerName}\n` +
      `📞 *Phone Number:* ${customerPhone}\n` +
      `${orderInfoText}\n` +
      `---------------------------------------------\n` +
      `📦 *Items Ordered:*\n${itemsText}\n` +
      `---------------------------------------------\n` +
      `💵 *Subtotal:* ₹${subtotal}\n` +
      `${orderType === 'delivery' ? `🚚 *Delivery:* ₹15\n` : ''}` +
      `💰 *Grand Total:* *₹${total}*\n` +
      `---------------------------------------------\n` +
      `💬 _Placing order from Website. Please confirm!_`;

    // WhatsApp Cafe Number
    const cafePhone = '919562899240';
    const waUrl = `https://wa.me/${cafePhone}?text=${encodeURIComponent(message)}`;
    
    window.open(waUrl, '_blank');
    
    // Clear cart and close modal after order placement
    setCart([]);
    setCartOpen(false);
    alert("Redirecting to WhatsApp to send your order! Thank you.");
  };

  // Contact Form Submission
  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactStatus('loading');
    
    // Simulate API request
    setTimeout(() => {
      setContactStatus('success');
      setContactName('');
      setContactEmail('');
      setContactMessage('');
    }, 1200);
  };

  // Filtered Menu Items
  const filteredMenuItems = MENU_ITEMS.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.subCategory === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredProduct = showcaseItems[activeShowcaseTab];

  return (
    <>
      {/* Navbar / Header */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          <a href="#" className="logo-link" onClick={() => setMobileMenuOpen(false)}>
            <Coffee className="logo-icon" size={28} />
            <span className="logo-text">SHAI <span>SOUQ</span></span>
          </a>
          
          <nav className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <a href="#" className="nav-item active" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#menu" className="nav-item" onClick={() => setMobileMenuOpen(false)}>Menu</a>
            <a href="#combos" className="nav-item" onClick={() => setMobileMenuOpen(false)}>Specials</a>
            <a href="#story" className="nav-item" onClick={() => setMobileMenuOpen(false)}>Our Story</a>
            <a href="#contact" className="nav-item" onClick={() => setMobileMenuOpen(false)}>Find Us</a>
          </nav>
          
          <div className="header-actions">
            <button className="cart-icon-btn" onClick={() => setCartOpen(true)} aria-label="Shopping Cart">
              <ShoppingBag size={20} />
              {getCartCount() > 0 && <span className="cart-count">{getCartCount()}</span>}
            </button>
            <button className="menu-toggle-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle Navigation Menu">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-sec">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>Campus Favorite in Aluva</span>
            </div>
            <h1 className="hero-title">
              Where Tradition <br />
              Meets the <span>Contemporary Vibe</span>
            </h1>
            <p className="hero-desc">
              Experience the rich flavor of authentic slow-brewed teas, creamy Avil Milk specials, icy refreshing mojitos, and gourmet zinger burgers. Nestled opposite Bharata Mata College, Choondy.
            </p>
            <div className="hero-btns">
              <a href="#menu" className="btn-primary">
                Explore Menu <ChevronRight size={18} />
              </a>
              <a href="#combos" className="btn-outline">
                Combo Deals
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-value">4.6 ★</span>
                <span className="stat-label">Google Rating</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">28+</span>
                <span className="stat-label">Handcrafted Items</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">11 PM</span>
                <span className="stat-label">Open Daily Until</span>
              </div>
            </div>
          </div>

          <div className="hero-showcase">
            <div className="showcase-bg-glow"></div>
            <div className="showcase-circle-decor"></div>
            
            {featuredProduct && (
              <div className="showcase-card glass-panel animate-float">
                <div className="showcase-image-wrapper">
                  <img 
                    src={featuredProduct.image} 
                    alt={featuredProduct.name} 
                    className="showcase-img"
                  />
                </div>
                <div className="showcase-details">
                  <div className="showcase-cat">{featuredProduct.subCategory.replace('-', ' ')}</div>
                  <h3 className="showcase-name">{featuredProduct.name}</h3>
                  <div className="showcase-price">₹{featuredProduct.price}</div>
                  
                  <button 
                    className="btn-primary" 
                    style={{ marginTop: '1.2rem', padding: '0.6rem 1.4rem', fontSize: '0.9rem' }}
                    onClick={() => addToCart(featuredProduct)}
                  >
                    Add to Cart <Plus size={16} />
                  </button>
                </div>
              </div>
            )}
            
            <div className="showcase-nav-tabs">
              <button 
                className={`showcase-nav-btn ${activeShowcaseTab === 'tea-coffee' ? 'active' : ''}`}
                onClick={() => setActiveShowcaseTab('tea-coffee')}
              >
                Chai
              </button>
              <button 
                className={`showcase-nav-btn ${activeShowcaseTab === 'avil-milk' ? 'active' : ''}`}
                onClick={() => setActiveShowcaseTab('avil-milk')}
              >
                Avil Milk
              </button>
              <button 
                className={`showcase-nav-btn ${activeShowcaseTab === 'mojitos' ? 'active' : ''}`}
                onClick={() => setActiveShowcaseTab('mojitos')}
              >
                Mojitos
              </button>
              <button 
                className={`showcase-nav-btn ${activeShowcaseTab === 'burgers' ? 'active' : ''}`}
                onClick={() => setActiveShowcaseTab('burgers')}
              >
                Burgers
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-sec">
        <div className="container features-grid">
          <div className="feature-card glass-panel">
            <div className="feature-icon-wrapper">
              <Award size={24} />
            </div>
            <h3 className="feature-title">Premium Quality</h3>
            <p className="feature-desc">We use local dairy, fresh fruits, and handpicked tea leaves to ensure every sip and bite is gourmet standard.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon-wrapper">
              <MapPin size={24} />
            </div>
            <h3 className="feature-title">Student Hangout</h3>
            <p className="feature-desc">Perfect spot opposite Bharata Mata College, Choondy for group studies, celebrations, or daily relaxation.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon-wrapper">
              <Phone size={24} />
            </div>
            <h3 className="feature-title">WhatsApp Ordering</h3>
            <p className="feature-desc">Order on our website and checkout seamlessly via WhatsApp for dine-in, takeaway, or hostel delivery.</p>
          </div>
        </div>
      </section>

      {/* Student Specials Combos */}
      <section id="combos" className="combos-sec">
        <div className="container">
          <h2>Student Combos & Offers</h2>
          
          <div className="student-notice-card glass-panel">
            <Award className="student-notice-icon" size={40} />
            <div className="student-notice-content">
              <h3>Flash Your College ID for 10% Off!</h3>
              <p>Show your Bharata Mata College ID card to the cashier and get a flat 10% discount on total bills above ₹200. Applicable for Dine-in and Takeaways only.</p>
            </div>
          </div>

          <div className="combos-grid">
            {COMBOS.map((combo) => (
              <div key={combo.id} className="combo-card glass-panel">
                <div>
                  <span className="combo-badge">{combo.tag}</span>
                  <h3 className="combo-title">{combo.name}</h3>
                  <p className="combo-desc">{combo.description}</p>
                </div>
                <div className="combo-footer">
                  <div className="combo-price-block">
                    <span className="combo-save-badge">Save ₹{combo.originalPrice - combo.price}</span>
                    <div className="combo-price-flex">
                      <span className="combo-price">₹{combo.price}</span>
                      <span className="combo-orig-price">₹{combo.originalPrice}</span>
                    </div>
                  </div>
                  <button className="combo-add-btn" onClick={() => addComboToCart(combo)}>
                    Add Combo
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Menu Section */}
      <section id="menu" className="menu-sec">
        <div className="container">
          <h2>Browse Our Menu</h2>
          
          <div className="menu-controls">
            {/* Search Input */}
            <div className="search-wrapper">
              <input 
                type="text" 
                placeholder="Search for tea, burgers, milkshakes..." 
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="search-icon" size={18} />
            </div>

            {/* Category Tabs */}
            <div className="category-tabs-container">
              <div className="category-tabs">
                {CATEGORIES.map((cat) => (
                  <button 
                    key={cat.id} 
                    className={`cat-tab ${activeCategory === cat.id ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Menu Grid */}
          <div className="menu-grid">
            {filteredMenuItems.length > 0 ? (
              filteredMenuItems.map((item) => {
                const cartItem = cart.find(ci => ci.item.id === item.id);
                const quantity = cartItem ? cartItem.quantity : 0;
                
                return (
                  <div key={item.id} className="menu-card glass-panel">
                    <div className="menu-img-container">
                      <img src={item.image} alt={item.name} className="menu-img" />
                      <div className="card-badges">
                        <span className={item.isVeg ? "veg-badge" : "nonveg-badge"}>
                          <span className={item.isVeg ? "veg-dot" : "nonveg-dot"}></span>
                        </span>
                        {item.tags.length > 0 && (
                          <span className="tag-badge">{item.tags[0]}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="menu-details">
                      <div className="menu-header-flex">
                        <h3 className="menu-item-name">{item.name}</h3>
                        <span className="menu-rating">
                          <Star size={12} style={{ fill: 'var(--primary)' }} /> {item.rating}
                        </span>
                      </div>
                      <p className="menu-item-desc">{item.description}</p>
                      
                      <div className="menu-footer-flex">
                        <span className="menu-item-price">₹{item.price}</span>
                        
                        {quantity > 0 ? (
                          <div className="qty-control">
                            <button className="qty-btn" onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity">
                              <Minus size={14} />
                            </button>
                            <span className="qty-val">{quantity}</span>
                            <button className="qty-btn" onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity">
                              <Plus size={14} />
                            </button>
                          </div>
                        ) : (
                          <button className="add-cart-btn" onClick={() => addToCart(item)}>
                            Add <Plus size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="empty-menu">
                <Coffee className="empty-menu-icon" size={48} />
                <h3>No items found</h3>
                <p>We couldn't find any items matching your search query. Try typing something else!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="story" className="story-sec">
        <div className="container story-grid">
          <div className="story-img-panel">
            <div className="story-glow-decor"></div>
            <div className="story-border-decor"></div>
            <div className="story-main-img-wrapper">
              <img src="/images/tea.png" alt="Shai Souq Chai Brewing" className="story-img" />
            </div>
          </div>
          <div className="story-content">
            <h2 className="story-title">Our Story & Vibe</h2>
            <p className="story-highlight">
              A cozy escape where students, neighborhood residents, and coffee enthusiasts unite over exceptional flavors.
            </p>
            <p className="story-p">
              Established right opposite the bustling campus of Bharata Mata College in Aluva, Shai Souq started as a humble tea spot with a dream: to blend the age-old heritage of slow-brewed tea (Chai) with modern, mouthwatering street-side cafe bites. 
            </p>
            <p className="story-p">
              Our name, reflecting a "Tea Marketplace", signifies a sanctuary filled with aromatic spices, laughter of students, and premium handcrafted items. From Malabar's favorite Avil Milk desserts to thick chocolate shakes, ice-cold mojitos, and our crispy signature chicken zinger burgers, we serve happiness in every plate and glass.
            </p>
            <div className="story-features">
              <div className="story-feature-item">
                <Clock className="story-f-icon" size={18} />
                <span className="story-f-text">Late Night Hangout</span>
              </div>
              <div className="story-feature-item">
                <Award className="story-f-icon" size={18} />
                <span className="story-f-text">Student Friendly Rates</span>
              </div>
              <div className="story-feature-item">
                <MapPin className="story-f-icon" size={18} />
                <span className="story-f-text">Directly Near Campus</span>
              </div>
              <div className="story-feature-item">
                <Coffee className="story-f-icon" size={18} />
                <span className="story-f-text">Handcrafted Recipes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Find Us Section */}
      <section id="contact" className="contact-sec">
        <div className="container contact-grid">
          <div className="contact-info-panel">
            <div>
              <h2>Visit Shai Souq</h2>
              <p>Drop by for a tea break or order online. We'd love to serve you!</p>
            </div>
            
            <div className="contact-cards-container">
              <div className="contact-info-card glass-panel">
                <div className="contact-info-icon-box">
                  <MapPin size={22} />
                </div>
                <div className="contact-info-details">
                  <h4>Our Location</h4>
                  <p>Opposite Bharata Mata College, Choondy, Aluva, Kerala - 683112</p>
                </div>
              </div>
              
              <div className="contact-info-card glass-panel">
                <div className="contact-info-icon-box">
                  <Phone size={22} />
                </div>
                <div className="contact-info-details">
                  <h4>Call to Order / Inquire</h4>
                  <p><a href="tel:+919562899240">+91 95628 99240</a></p>
                </div>
              </div>
              
              <div className="contact-info-card glass-panel">
                <div className="contact-info-icon-box">
                  <Clock size={22} />
                </div>
                <div className="contact-info-details">
                  <h4>Opening Hours</h4>
                  <div className="hours-list" style={{ marginTop: '0.4rem', width: '220px' }}>
                    <div className="hours-row">
                      <span className="hours-day">Monday – Sunday</span>
                      <span className="hours-time">10:00 AM – 11:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-interactive-panel">
            {/* Embedded Google Map using final resolved location */}
            <div className="map-wrapper">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.3288820067645!2d76.3688173!3d10.0721208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b08095a1c24353b%3A0x11317cba1f2cb006!2sShai%20Souk%C2%AE%2C%20Resto%20Caf%C3%A9!5e0!3m2!1sen!2sin!4v1717960000000!5m2!1sen!2sin" 
                title="Shai Souq Resto Cafe Location Map"
                className="map-iframe"
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Simple Contact Form */}
            <form onSubmit={handleContactSubmit} className="contact-form glass-panel">
              <h4>Send us a Message</h4>
              
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="c-name">Name</label>
                  <input 
                    type="text" 
                    id="c-name" 
                    className="form-control" 
                    required 
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="c-email">Email</label>
                  <input 
                    type="email" 
                    id="c-email" 
                    className="form-control" 
                    required 
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label htmlFor="c-msg">Your Message</label>
                <textarea 
                  id="c-msg" 
                  className="form-control" 
                  required 
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn" disabled={contactStatus === 'loading'}>
                {contactStatus === 'loading' ? 'Sending...' : contactStatus === 'success' ? 'Message Sent!' : 'Send Message'}
              </button>
              
              {contactStatus === 'success' && (
                <p style={{ color: 'var(--veg)', fontSize: '0.85rem', marginTop: '0.5rem', textAlign: 'center' }}>
                  Thank you! We have received your message and will respond shortly.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-col">
            <div className="footer-logo">
              <Coffee className="logo-icon" size={24} style={{ color: 'var(--primary)' }} />
              <span className="footer-logo-text">SHAI <span>SOUQ</span></span>
            </div>
            <p className="footer-desc">
              Your favorite local Resto Café in Choondy, Aluva. Handcrafting memories through exceptional teas, cold shakes, and fusion meals.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link" aria-label="Facebook"><Award size={18} /></a>
              <a href="#" className="social-link" aria-label="Instagram"><Sparkles size={18} /></a>
              <a href="#" className="social-link" aria-label="Twitter"><Coffee size={18} /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#">Home</a></li>
              <li><a href="#menu">Our Menu</a></li>
              <li><a href="#combos">Combo Offers</a></li>
              <li><a href="#story">Our Story</a></li>
              <li><a href="#contact">Contact & Map</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Get In Touch</h4>
            <div className="footer-contact-item">
              <MapPin className="footer-contact-icon" size={18} />
              <span className="footer-contact-text">Opposite Bharata Mata College, Choondy, Aluva, Kerala - 683112</span>
            </div>
            <div className="footer-contact-item">
              <Phone className="footer-contact-icon" size={18} />
              <span className="footer-contact-text">+91 95628 99240</span>
            </div>
            <div className="footer-contact-item">
              <Clock className="footer-contact-icon" size={18} />
              <span className="footer-contact-text">Daily: 10:00 AM – 11:00 PM</span>
            </div>
          </div>
        </div>
        
        <div className="container footer-bottom">
          <p>&copy; {new Date().getFullYear()} <span>Shai Souq Resto Café</span>. All Rights Reserved. Crafted for the campus and coffee lovers.</p>
        </div>
      </footer>

      {/* Shopping Cart Slider Drawer */}
      <div className={`cart-overlay ${cartOpen ? 'open' : ''}`} onClick={() => setCartOpen(false)}>
        <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="cart-header">
            <h3><ShoppingBag size={20} style={{ color: 'var(--primary)' }} /> Your Order Cart</h3>
            <button className="close-cart-btn" onClick={() => setCartOpen(false)} aria-label="Close cart">
              <X size={20} />
            </button>
          </div>
          
          <div className="cart-body">
            {cart.length === 0 ? (
              <div className="empty-cart-state">
                <ShoppingBag className="empty-cart-icon" size={48} />
                <h4>Your cart is empty</h4>
                <p>Browse our menu and add items to your cart. They'll show up here!</p>
                <button className="btn-primary" style={{ marginTop: '1rem' }} onClick={() => setCartOpen(false)}>
                  Browse Menu
                </button>
              </div>
            ) : (
              <div className="cart-items-list">
                {cart.map((cartItem) => (
                  <div key={cartItem.item.id} className="cart-item">
                    <div className="cart-item-img-wrapper">
                      <img src={cartItem.item.image} alt={cartItem.item.name} className="cart-item-img" />
                    </div>
                    <div className="cart-item-details">
                      <div className="cart-item-name">{cartItem.item.name}</div>
                      <div className="cart-item-price-row">
                        <span className="cart-item-price">₹{cartItem.item.price * cartItem.quantity}</span>
                        <div className="qty-control" style={{ height: '30px' }}>
                          <button className="qty-btn" onClick={() => updateQuantity(cartItem.item.id, -1)} aria-label="Decrease quantity">
                            <Minus size={10} />
                          </button>
                          <span className="qty-val" style={{ fontSize: '0.8rem', minWidth: '16px' }}>{cartItem.quantity}</span>
                          <button className="qty-btn" onClick={() => updateQuantity(cartItem.item.id, 1)} aria-label="Increase quantity">
                            <Plus size={10} />
                          </button>
                        </div>
                        <button className="cart-item-remove-btn" onClick={() => removeFromCart(cartItem.item.id)} aria-label="Remove item">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {cart.length > 0 && (
            <div className="cart-checkout-section">
              <div className="cart-summary-row">
                <span>Items Subtotal</span>
                <span>₹{getCartTotal()}</span>
              </div>
              <div className="cart-summary-row">
                <span>Estimated Charge</span>
                <span>{orderType === 'delivery' ? '₹15' : 'Free'}</span>
              </div>
              <div className="cart-summary-row total">
                <span>Grand Total</span>
                <span>₹{getCartTotal() + (orderType === 'delivery' ? 15 : 0)}</span>
              </div>
              
              {/* Checkout Info Form */}
              <form onSubmit={handlePlaceOrder} className="checkout-details-form">
                <div className="form-group">
                  <label>Order Type</label>
                  <div className="order-type-selector">
                    <button 
                      type="button" 
                      className={`order-type-btn ${orderType === 'takeaway' ? 'active' : ''}`}
                      onClick={() => setOrderType('takeaway')}
                    >
                      Takeaway
                    </button>
                    <button 
                      type="button" 
                      className={`order-type-btn ${orderType === 'dinein' ? 'active' : ''}`}
                      onClick={() => setOrderType('dinein')}
                    >
                      Dine In
                    </button>
                    <button 
                      type="button" 
                      className={`order-type-btn ${orderType === 'delivery' ? 'active' : ''}`}
                      onClick={() => setOrderType('delivery')}
                    >
                      Delivery
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="cart-form-control"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
                
                <div className="form-group">
                  <input 
                    type="tel" 
                    placeholder="Your Phone Number" 
                    className="cart-form-control"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                  />
                </div>

                {orderType === 'dinein' && (
                  <div className="form-group">
                    <input 
                      type="text" 
                      placeholder="Table Number (Optional)" 
                      className="cart-form-control"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                    />
                  </div>
                )}

                {orderType === 'delivery' && (
                  <div className="form-group">
                    <textarea 
                      placeholder="Delivery Address / Hostel Name & Room No." 
                      className="cart-form-control"
                      rows={2}
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                    ></textarea>
                  </div>
                )}
                
                <button type="submit" className="checkout-btn">
                  <ShoppingBag size={18} /> Confirm Order via WhatsApp
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
