import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  ChevronDown,
  Calendar,
  Gauge,
  Battery,
  CheckCircle2,
  Settings,
  Compass,
  Zap,
  X,
  User,
  Sun,
  Moon,
  Menu
} from 'lucide-react';
import { CARS_DATA, SHOWROOM_DETAILS } from './data/cars';
import logoImg from './assets/logo.png';
import heroVideo from './assets/video.mp4';
import posterImg from './assets/hero.png';
import './App.css';

function App() {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCar, setSelectedCar] = useState(null);
  const [showCitySwitcher, setShowCitySwitcher] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Booking Form State
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    model: '',
    date: '',
    time: ''
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Monitor scroll for navbar styles
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    // load theme preference (default to dark mode if not set)
    const saved = localStorage.getItem('ig_theme_dark');
    if (saved !== null) {
      setIsDarkMode(saved === 'true');
    } else {
      setIsDarkMode(true);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reset category and booking details when location switches
  const handleLocationChange = (location) => {
    setSelectedLocation(location);
    setActiveCategory('All');
    setShowCitySwitcher(false);
    setBookingSuccess(false);
    setIsMobileMenuOpen(false);
    setBookingForm({
      name: '',
      email: '',
      phone: '',
      model: CARS_DATA[location]?.[0]?.name || '',
      date: '',
      time: ''
    });
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Form Inputs
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Submit Booking Form
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.email || !bookingForm.phone || !bookingForm.model) {
      alert("Please fill in all required fields.");
      return;
    }
    setBookingSuccess(true);
  };

  const activeShowroom = SHOWROOM_DETAILS[selectedLocation];
  const activeCars = CARS_DATA[selectedLocation] || [];
  
  // Get unique categories for active showroom
  const categories = ['All', ...new Set(activeCars.map(car => car.type))];

  // Filter cars based on active category
  const filteredCars = activeCategory === 'All' 
    ? activeCars 
    : activeCars.filter(car => car.type === activeCategory);

  const featuredCar = activeCars.find(car => car.featured) || activeCars[0];

  // Framer Motion Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { type: 'spring', stiffness: 80, damping: 15 } 
    }
  };

  const floatAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut"
    }
  };

  const themeModeClass = isDarkMode ? 'theme-dark-mode' : 'theme-minimal-mode';

  return (
    <div className={`${selectedLocation ? activeShowroom.themeClass : ''} ${themeModeClass}`.trim()}>
      <AnimatePresence mode="wait">
        
        {/* ========================================================
            STAGE 1: Location Selector Entrance Screen
            ======================================================== */}
        {!selectedLocation && (
          <motion.div 
            className="location-selector-container"
            key="location-selector"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="center-divider">OR</div>
            <div className="selector-grid">
              
              {/* Karachi Panel */}
              <div 
                className="city-panel karachi-panel"
                onClick={() => handleLocationChange('karachi')}
              >
                <div className="city-overlay"></div>
                <div className="city-glow karachi-glow"></div>
                <div className="city-header-brand" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <img src={logoImg} alt="IG Motors Logo" style={{ height: '32px', width: 'auto', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <span>IG MOTORS</span>
                </div>
                
                <div className="city-panel-content">
                  <div className="city-badge">Coastal Showroom</div>
                  <h2 className="city-heading">KARACHI</h2>
                  <p className="city-tag">Experience absolute luxury in the City of Lights. Explore marine-grade performance and city-ready SUVs.</p>
                  <button className="explore-btn">
                    ENTER SHOWROOM <ArrowRight size={16} />
                  </button>
                </div>

                <div className="city-footer-info">
                  <span>C-15, Block-20, F.B. AREA, MAIN SHAHRAH-E-PAKISTAN, KARACHI</span>
                  <span>•</span>
                  <span>(021) 36830700</span>
                </div>
              </div>

              {/* Islamabad Panel */}
              <div 
                className="city-panel islamabad-panel"
                onClick={() => handleLocationChange('islamabad')}
              >
                <div className="city-overlay"></div>
                <div className="city-glow islamabad-glow"></div>
                <div className="city-header-brand" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <img src={logoImg} alt="IG Motors Logo" style={{ height: '32px', width: 'auto', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <span>IG MOTORS</span>
                </div>
                
                <div className="city-panel-content">
                  <div className="city-badge">Capital Lounge</div>
                  <h2 className="city-heading">ISLAMABAD</h2>
                  <p className="city-tag">Elite aesthetics meets executive comfort. Discover pristine imports, diplomatic clearance, & AWD sports cars.</p>
                  <button className="explore-btn">
                    ENTER SHOWROOM <ArrowRight size={16} />
                  </button>
                </div>

                <div className="city-footer-info">
                  <span>KH-1127 SIHALA, MAIN ISLAMABAD EXPRESSWAY, OOP.SOAN GADEN, ISLAMABAD</span>
                  <span>•</span>
                  <span>0213-6830700</span>
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* ========================================================
            STAGE 2: Location-Specific Showroom Landing Page
            ======================================================== */}
        {selectedLocation && (
          <motion.div 
            className="showroom-wrapper"
            key="showroom-dashboard"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="grid-overlay"></div>

            {/* Navbar */}
            <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
              <div className="nav-brand">
                <div className="brand-logo-container" onClick={() => { setSelectedLocation(null); setIsMobileMenuOpen(false); }}>
                  <img src={logoImg} className="brand-logo-img" alt="IG Motors Logo" />
                  <span className="brand-logo-text">IG <span>MOTORS</span></span>
                </div>
              </div>

              <ul className="nav-links">
                <li><a href="#hero">Home</a></li>
                <li><a href="#inventory">Inventory</a></li>
                <li><a href="#booking">Book Test Drive</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>

              <div className="nav-actions">
                <button
                  className="theme-toggle-btn"
                  onClick={() => {
                    setIsDarkMode(prev => {
                      const next = !prev;
                      localStorage.setItem('ig_theme_dark', String(next));
                      return next;
                    });
                  }}
                  aria-label="Toggle theme"
                >
                  {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                <div className="city-badge-nav">
                  <MapPin size={12} style={{ marginRight: '4px' }} />
                  {selectedLocation}
                </div>
                
                <div style={{ position: 'relative' }}>
                  <button 
                    className="city-switcher-btn"
                    onClick={() => setShowCitySwitcher(!showCitySwitcher)}
                  >
                    Switch City <ChevronDown size={14} />
                  </button>

                  <AnimatePresence>
                    {showCitySwitcher && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="city-switcher-menu"
                      >
                        <button 
                          className={`city-switcher-item ${selectedLocation === 'karachi' ? 'active' : ''}`}
                          onClick={() => handleLocationChange('karachi')}
                        >
                          Karachi Showroom
                        </button>
                        <button 
                          className={`city-switcher-item ${selectedLocation === 'islamabad' ? 'active' : ''}`}
                          onClick={() => handleLocationChange('islamabad')}
                        >
                          Islamabad Showroom
                        </button>
                        <button 
                          className="city-switcher-item muted"
                          onClick={() => setSelectedLocation(null)}
                        >
                          Main Menu
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Mobile Hamburger Menu Button */}
              <button 
                className="hamburger-btn"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle Mobile Menu"
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>

              {/* Mobile Nav Menu Drawer */}
              <AnimatePresence>
                {isMobileMenuOpen && (
                  <motion.div 
                    className="mobile-nav-menu"
                    initial={{ opacity: 0, x: '100%' }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: '100%' }}
                    transition={{ type: 'tween', duration: 0.3 }}
                  >
                    <div className="mobile-menu-header">
                      <div className="brand-logo-container" onClick={() => { setSelectedLocation(null); setIsMobileMenuOpen(false); }}>
                        <img src={logoImg} className="brand-logo-img" alt="IG Motors Logo" />
                        <span className="brand-logo-text">IG <span>MOTORS</span></span>
                      </div>
                      <button className="mobile-menu-close" onClick={() => setIsMobileMenuOpen(false)}>
                        <X size={22} />
                      </button>
                    </div>

                    <ul className="mobile-nav-links">
                      <li><a href="#hero" onClick={() => setIsMobileMenuOpen(false)}>Home</a></li>
                      <li><a href="#inventory" onClick={() => setIsMobileMenuOpen(false)}>Inventory</a></li>
                      <li><a href="#booking" onClick={() => setIsMobileMenuOpen(false)}>Book Test Drive</a></li>
                      <li><a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a></li>
                    </ul>

                    <div className="mobile-menu-divider"></div>

                    <div className="mobile-menu-actions">
                      <div className="mobile-menu-action-item">
                        <span>Theme Mode</span>
                        <button
                          className="theme-toggle-btn"
                          onClick={() => {
                            setIsDarkMode(prev => {
                              const next = !prev;
                              localStorage.setItem('ig_theme_dark', String(next));
                              return next;
                            });
                          }}
                        >
                          {isDarkMode ? <Sun size={14} style={{ marginRight: '6px' }} /> : <Moon size={14} style={{ marginRight: '6px' }} />}
                          {isDarkMode ? 'Light' : 'Dark'}
                        </button>
                      </div>

                      <div className="mobile-menu-action-item">
                        <span>Current Showroom</span>
                        <div className="city-badge-nav">
                          <MapPin size={12} style={{ marginRight: '4px' }} /> {selectedLocation}
                        </div>
                      </div>

                      <div className="mobile-menu-action-item" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '0.6rem' }}>
                        <span>Switch Location</span>
                        <div className="mobile-city-selector">
                          <button 
                            className={`mobile-city-btn ${selectedLocation === 'karachi' ? 'active' : ''}`}
                            onClick={() => handleLocationChange('karachi')}
                          >
                            Karachi Showroom
                          </button>
                          <button 
                            className={`mobile-city-btn ${selectedLocation === 'islamabad' ? 'active' : ''}`}
                            onClick={() => handleLocationChange('islamabad')}
                          >
                            Islamabad Showroom
                          </button>
                          <button 
                            className="mobile-city-btn muted"
                            onClick={() => { setSelectedLocation(null); setIsMobileMenuOpen(false); }}
                          >
                            Main Menu
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </header>

            {/* Hero Section */}
            <section id="hero" className="hero-section">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                preload="auto"
                poster={posterImg}
                className="hero-video-bg"
              >
                <source src={heroVideo} type="video/mp4" />
              </video>
              <div className="hero-bg-overlay"></div>
              <div className="hero-bg-glow"></div>
              <div className="hero-grid">
                
                <motion.div 
                  className="hero-content"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                >
                  <div className="location-tag">
                    <MapPin size={16} /> <span>IG Motors {selectedLocation}</span>
                  </div>
                  {/* Hero title and description removed per user request */}

                  <div className="hero-buttons">
                    <a href="#inventory" className="btn-primary">
                      Explore Fleet <ArrowRight size={16} />
                    </a>
                    <a href="#booking" className="btn-secondary">
                      Book Test Drive
                    </a>
                  </div>
                  {/* Hero stats removed per user request */}
                </motion.div>

                {/* Right Side Showcase Car Card */}
                <motion.div 
                  className="hero-visual"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <div className="visual-plate"></div>
                  <motion.div 
                    className="visual-car-card"
                    animate={floatAnimation}
                  >
                    <div className="visual-img-container">
                      <div className="visual-badge">Branch Spotlight</div>
                      <img src={featuredCar.image} alt={featuredCar.name} />
                    </div>
                    <div className="visual-info">
                      <div className="visual-name">
                        <h3>{featuredCar.name}</h3>
                        <p>{featuredCar.type} • {featuredCar.engine.split(' ')[0]}</p>
                      </div>
                      <div className="visual-price">
                        <div className="price-tag-label">Showroom Price</div>
                        <div className="price-val">{featuredCar.price}</div>
                      </div>
                    </div>
                    <button 
                      className="btn-card-primary" 
                      style={{ marginTop: '1.25rem' }}
                      onClick={() => setSelectedCar(featuredCar)}
                    >
                      Specifications Detail
                    </button>
                  </motion.div>
                </motion.div>

              </div>
            </section>

            {/* Inventory Section */}
            <section id="inventory" className="inventory-section">
              <div className="section-header">
                <div className="section-badge">Exclusive Inventory</div>
                <h2 className="section-title">The Masterpiece Collection</h2>
                <p className="section-description">
                  Filter through our premium selection of exotic sports cars, ultimate luxury cruisers, and green electric vehicles currently parked at our {selectedLocation} showroom.
                </p>
              </div>

              {/* Filters */}
              <div className="filter-bar">
                {categories.map((cat, idx) => (
                  <button
                    key={idx}
                    className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Grid */}
              <motion.div 
                className="inventory-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                <AnimatePresence mode="popLayout">
                  {filteredCars.map((car) => (
                    <motion.div 
                      layout
                      className="car-card" 
                      key={car.id}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4 }}
                    >
                      <div className="card-img-wrapper">
                        <span className="card-tag">{car.type}</span>
                        <img src={car.image} alt={car.name} />
                      </div>
                      <div className="card-content">
                        <div className="brand-row">
                          <span className="car-brand">{car.brand}</span>
                          <span className="car-price">{car.price}</span>
                        </div>
                        <h3 className="car-name">{car.name}</h3>
                        <p className="car-desc">{car.description}</p>
                        
                        <div className="car-specs">
                          <div className="spec-info">
                            <span className="spec-icon-label"><Zap size={11} /> Power</span>
                            <span className="spec-val" title={car.power}>{car.power}</span>
                          </div>
                          <div className="spec-info">
                            <span className="spec-icon-label"><Settings size={11} /> Gearbox</span>
                            <span className="spec-val" title={car.transmission}>{car.transmission.split(' ')[0]}</span>
                          </div>
                          <div className="spec-info">
                            <span className="spec-icon-label"><Compass size={11} /> Eco</span>
                            <span className="spec-val" title={car.mileage}>{car.mileage.split(' ')[0]}</span>
                          </div>
                        </div>

                        <div className="card-actions">
                          <button 
                            className="btn-card-primary"
                            onClick={() => setSelectedCar(car)}
                          >
                            Explore Mechanics
                          </button>
                          <a 
                            href="#booking" 
                            className="btn-secondary" 
                            style={{ 
                              justifyContent: 'center', 
                              padding: '0.75rem', 
                              fontSize: '0.85rem',
                              borderRadius: '12px' 
                            }}
                            onClick={() => setBookingForm(prev => ({ ...prev, model: car.name }))}
                          >
                            Test Drive
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </section>

            {/* Test Drive Booking Section */}
            <section id="booking" className="booking-section">
              <div className="booking-grid">
                
                <div className="booking-info-panel">
                  <div className="section-badge">Reserve Your Experience</div>
                  <h2 className="booking-title">Get Behind The Wheel</h2>
                  <p className="booking-description">
                    Booking a test drive at IG Motors {selectedLocation} ensures a dedicated relationship manager and a customized drive session along the premium routes of the city. Feel the horsepower, experience the lounge layout, and command the road.
                  </p>

                  <div className="booking-features-list">
                    <div className="b-feature-item">
                      <div className="b-feature-icon">
                        <Zap size={20} />
                      </div>
                      <div className="b-feature-text">
                        <h4>Pre-heated Cabin & Custom Setup</h4>
                        <p>We configure the vehicle settings, seating profile, and climate control prior to your arrival.</p>
                      </div>
                    </div>

                    <div className="b-feature-item">
                      <div className="b-feature-icon">
                        <User size={20} />
                      </div>
                      <div className="b-feature-text">
                        <h4>Elite Concierge Companion</h4>
                        <p>A certified pilot engineer will ride along to showcase all driving dynamics, tech assist modes, and ADAS specs.</p>
                      </div>
                    </div>

                    <div className="b-feature-item">
                      <div className="b-feature-icon">
                        <Clock size={20} />
                      </div>
                      <div className="b-feature-text">
                        <h4>60-Minute Extended Track</h4>
                        <p>No rushed drives. Navigate standard city highway tarmac and curves to fully test handling & dampening.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form Wrapper */}
                <div className="booking-form-wrapper">
                  <h3 className="form-title">Test Drive Reservation</h3>
                  <p className="form-tagline">Please select your preferred details below</p>
                  
                  <form onSubmit={handleBookingSubmit}>
                    <div className="form-group-row">
                      <div className="form-field">
                        <label htmlFor="name">Full Name *</label>
                        <input 
                          type="text" 
                          id="name" 
                          name="name" 
                          required 
                          value={bookingForm.name}
                          onChange={handleFormChange}
                          placeholder="e.g. Nabeel Ahmed" 
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="phone">Phone Number *</label>
                        <input 
                          type="tel" 
                          id="phone" 
                          name="phone" 
                          required 
                          value={bookingForm.phone}
                          onChange={handleFormChange}
                          placeholder="e.g. 03001234567" 
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="email">Email Address *</label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        required 
                        value={bookingForm.email}
                        onChange={handleFormChange}
                        placeholder="nabeel@example.com" 
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="model">Select Vehicle Model *</label>
                      <select 
                        id="model" 
                        name="model" 
                        required
                        value={bookingForm.model}
                        onChange={handleFormChange}
                      >
                        {activeCars.map((car, idx) => (
                          <option key={idx} value={car.name}>{car.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group-row">
                      <div className="form-field">
                        <label htmlFor="date">Preferred Date</label>
                        <input 
                          type="date" 
                          id="date" 
                          name="date"
                          value={bookingForm.date}
                          onChange={handleFormChange} 
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="time">Preferred Time Slot</label>
                        <select 
                          id="time" 
                          name="time"
                          value={bookingForm.time}
                          onChange={handleFormChange}
                        >
                          <option value="">Select slot</option>
                          <option value="11:00 AM - 12:30 PM">11:00 AM - 12:30 PM</option>
                          <option value="01:00 PM - 02:30 PM">01:00 PM - 02:30 PM</option>
                          <option value="03:00 PM - 04:30 PM">03:00 PM - 04:30 PM</option>
                          <option value="05:00 PM - 06:30 PM">05:00 PM - 06:30 PM</option>
                          <option value="07:00 PM - 08:30 PM">07:00 PM - 08:30 PM</option>
                        </select>
                      </div>
                    </div>

                    <button type="submit" className="btn-form-submit">
                      Submit Reservation <ArrowRight size={16} />
                    </button>
                  </form>

                  {/* Booking Success Modal Overlay */}
                  <AnimatePresence>
                    {bookingSuccess && (
                      <motion.div 
                        className="form-success-overlay"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                      >
                        <div className="success-icon-ring">
                          <CheckCircle2 size={36} />
                        </div>
                        <h3 className="success-title">Reservation Requested</h3>
                        <p className="success-text">
                          Thank you <strong>{bookingForm.name}</strong>. Our VIP relationship officer for <strong>IG Motors {selectedLocation}</strong> will contact you shortly on <strong>{bookingForm.phone}</strong> to confirm your slot for the <strong>{bookingForm.model}</strong>.
                        </p>
                        <button 
                          type="button" 
                          className="btn-success-close"
                          onClick={() => {
                            setBookingSuccess(false);
                            setBookingForm({
                              name: '',
                              email: '',
                              phone: '',
                              model: activeCars[0]?.name || '',
                              date: '',
                              time: ''
                            });
                          }}
                        >
                          Back to Showroom
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            </section>

            {/* Contact & Map Section */}
            <section id="contact" className="contact-section">
              <div className="contact-grid">
                
                <div className="contact-info-panel">
                  <div className="section-badge">Visit Our Showroom</div>
                  <h2 className="section-title">We Are At Your Service</h2>
                  <p className="section-description">
                    Come visit us to check our physical collection, speak directly to our import advisors, or grab a signature coffee in our lounge.
                  </p>

                  <div className="contact-card-grid">
                    <div className="contact-detail-card">
                      <div className="contact-icon-wrapper">
                        <MapPin size={20} />
                      </div>
                      <div className="contact-text-wrapper">
                        <h4>Location Address</h4>
                        <p>{activeShowroom.address}</p>
                      </div>
                    </div>

                    <div className="contact-detail-card">
                      <div className="contact-icon-wrapper">
                        <Phone size={20} />
                      </div>
                      <div className="contact-text-wrapper">
                        <h4>Call Showroom Desk</h4>
                        <p>{activeShowroom.phone}</p>
                      </div>
                    </div>

                    <div className="contact-detail-card">
                      <div className="contact-icon-wrapper">
                        <Mail size={20} />
                      </div>
                      <div className="contact-text-wrapper">
                        <h4>Official Email Inquiry</h4>
                        <p>{activeShowroom.email}</p>
                      </div>
                    </div>

                    <div className="contact-detail-card">
                      <div className="contact-icon-wrapper">
                        <Clock size={20} />
                      </div>
                      <div className="contact-text-wrapper">
                        <h4>Showroom Timings</h4>
                        <p>{activeShowroom.hours}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="map-container">
                  <iframe 
                    title="IG Motors Showroom Location Map"
                    src={activeShowroom.googleMapUrl} 
                    loading="lazy" 
                    allowFullScreen
                  ></iframe>
                </div>

              </div>
            </section>

            {/* Footer */}
            <footer className="footer">
              <div className="footer-grid">
                <div className="footer-brand">
                  <h2>IG <span>MOTORS</span></h2>
                  <p>Pakistan's most trusted luxury automotive dealership. Importing cars of high caliber, certified grading, and providing bulletproof 3S warranties.</p>
                  
                  <div className="social-links">
                    <a href="#" className="social-icon-btn">FB</a>
                    <a href="#" className="social-icon-btn">IG</a>
                    <a href="#" className="social-icon-btn">YT</a>
                    <a href="#" className="social-icon-btn">LN</a>
                  </div>
                </div>

                <div className="footer-nav">
                  <h4>Showroom Map</h4>
                  <ul className="footer-links">
                    <li><a href="#hero">Top Showcase</a></li>
                    <li><a href="#inventory">Exclusive Inventory</a></li>
                    <li><a href="#booking">Test Drive Booking</a></li>
                    <li><a href="#contact">Location Contact</a></li>
                  </ul>
                </div>

                <div className="footer-newsletter">
                  <h4>Newsletter</h4>
                  <p>Subscribe to receive imports alerts, custom duties updates, & exclusive arrivals in Pakistan.</p>
                  <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); alert("Subscribed successfully!"); }}>
                    <input type="email" placeholder="Your email address" required />
                    <button type="submit">Join</button>
                  </form>
                </div>
              </div>

              <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} IG Motors Pakistan. All Rights Reserved.</p>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <a href="#">Privacy Policy</a>
                  <a href="#">Terms of Service</a>
                </div>
              </div>
            </footer>

            {/* Floating WhatsApp Action (customized message for Karachi/Islamabad) */}
            <a 
              href={`https://wa.me/${activeShowroom.phone.replace(/[^0-9]/g, '')}?text=Hi%20IG%20Motors%20${selectedLocation}%20team,%20I'm%20interested%20in%20learning%20more%20about%20your%20luxury%20car%20inventory.`}
              target="_blank" 
              rel="noreferrer"
              className="floating-whatsapp"
              title="Chat on WhatsApp"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 001.333 4.982L2 22l5.202-1.362a9.92 9.92 0 004.81 1.232h.005c5.505 0 9.99-4.478 9.99-9.985a9.965 9.965 0 00-2.926-7.062A9.919 9.919 0 0012.012 2zm0 1.636c2.23 0 4.327.869 5.903 2.447a8.318 8.318 0 012.44 5.902c-.001 4.593-3.743 8.33-8.336 8.33a8.286 8.286 0 01-4.225-1.155l-.303-.18-3.143.824.84-3.06-.197-.315a8.291 8.291 0 01-1.27-4.444c.002-4.593 3.744-8.33 8.337-8.33zm-3.905 5.12c-.215-.478-.44-.487-.643-.496l-.547-.008c-.19 0-.5.07-.76.353-.263.283-1.004.98-1.004 2.39 0 1.41 1.026 2.775 1.17 2.969.143.195 2.018 3.082 4.89 4.324.683.296 1.217.472 1.632.604.686.218 1.31.187 1.804.114.55-.082 1.692-.692 1.93-1.361.239-.67.239-1.243.167-1.361-.07-.119-.262-.19-.548-.332-.287-.142-1.693-.836-1.956-.931-.263-.095-.454-.142-.647.142-.19.284-.74.931-.908 1.12-.167.189-.335.213-.62.072-.287-.142-1.212-.447-2.31-1.427-.854-.76-1.43-1.701-1.597-1.984-.167-.284-.018-.438.125-.579.129-.127.287-.332.43-.496.143-.165.19-.283.287-.472.095-.19.047-.354-.024-.496-.07-.142-.643-1.55-.885-2.128z"/>
              </svg>
            </a>

            {/* ========================================================
                STAGE 3: Lightbox Modal for Mechanical Specs
                ======================================================== */}
            <AnimatePresence>
              {selectedCar && (
                <motion.div 
                  className="modal-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedCar(null)}
                >
                  <motion.div 
                    className="modal-content-card"
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 250 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    
                    {/* Close Button */}
                    <button 
                      className="modal-close-btn"
                      onClick={() => setSelectedCar(null)}
                    >
                      <X size={18} />
                    </button>

                    {/* Image Header */}
                    <div className="modal-image-wrapper">
                      <img 
                        src={selectedCar.image} 
                        alt={selectedCar.name} 
                        className="modal-image"
                      />
                      <div className="modal-image-overlay"></div>
                      <span className="card-tag modal-image-tag">{selectedCar.type}</span>
                    </div>

                    {/* Spec details body */}
                    <div className="modal-body">
                      <span className="car-brand modal-brand">
                        {selectedCar.brand}
                      </span>
                      <h3 className="modal-title">
                        {selectedCar.name}
                      </h3>
                      
                      <p className="modal-desc">
                        {selectedCar.description}
                      </p>

                      <div className="modal-specs-grid">
                        <div className="modal-spec-item">
                          <Gauge size={20} className="modal-spec-icon" />
                          <div>
                            <span className="modal-spec-label">Engine Power</span>
                            <span className="modal-spec-value">{selectedCar.power}</span>
                          </div>
                        </div>

                        <div className="modal-spec-item">
                          <Settings size={20} className="modal-spec-icon" />
                          <div>
                            <span className="modal-spec-label">Transmission</span>
                            <span className="modal-spec-value">{selectedCar.transmission}</span>
                          </div>
                        </div>

                        <div className="modal-spec-item">
                          <Compass size={20} className="modal-spec-icon" />
                          <div>
                            <span className="modal-spec-label">Fuel Economy</span>
                            <span className="modal-spec-value">{selectedCar.mileage}</span>
                          </div>
                        </div>

                        <div className="modal-spec-item">
                          <Battery size={20} className="modal-spec-icon" />
                          <div>
                            <span className="modal-spec-label">Mechanical Engine</span>
                            <span className="modal-spec-value">{selectedCar.engine}</span>
                          </div>
                        </div>
                      </div>

                      <div className="modal-footer">
                        <div>
                          <span className="modal-footer-price-label">Showroom Booking Price</span>
                          <span className="modal-footer-price-val">{selectedCar.price}</span>
                        </div>

                        <a 
                          href="#booking"
                          className="btn-primary modal-footer-btn"
                          onClick={() => {
                            setSelectedCar(null);
                            setBookingForm(prev => ({ ...prev, model: selectedCar.name }));
                          }}
                        >
                          Book Test Drive <ArrowRight size={16} />
                        </a>
                      </div>

                    </div>

                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}

export default App;
