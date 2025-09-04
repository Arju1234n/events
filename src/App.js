import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaUsers, 
  FaTrophy, 
  FaCode, 
  FaRobot, 
  FaLightbulb,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaBars,
  FaTimes,
  FaLinkedin,
  FaUniversity,
  FaClock,
  FaAward,
  FaUserTie,
  FaVolumeUp,
  FaVolumeMute,
  FaDownload,
  FaShare,
  FaHeart,
  FaRegHeart,
  FaArrowUp,
  FaInstagram,
  FaFacebook,
  FaGlobe
} from 'react-icons/fa';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [likedEvents, setLikedEvents] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    semester: '',
    department: '',
    experience: '',
    motivation: ''
  });
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  const [activeFaq, setActiveFaq] = useState(null);
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Countdown Timer Effect
  useEffect(() => {
    const eventDate = new Date('2025-03-15T09:00:00').getTime();
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = eventDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Loading Effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
    alert('Thank you for registering as a volunteer! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      semester: '',
      department: '',
      experience: '',
      motivation: ''
    });
  };

  const toggleLike = (eventName) => {
    setLikedEvents(prev => 
      prev.includes(eventName) 
        ? prev.filter(name => name !== eventName)
        : [...prev, eventName]
    );
  };

  const shareEvent = (eventName) => {
    if (navigator.share) {
      navigator.share({
        title: `TechYantra 2024 - ${eventName}`,
        text: `Check out the ${eventName} competition at TechYantra 2024!`,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${eventName} - ${window.location.href}`);
      alert('Event link copied to clipboard!');
    }
  };

  const downloadBrochure = () => {
    // Simulate brochure download
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'TechYantra-2024-Brochure.pdf';
    link.click();
    alert('Brochure download started!');
  };

  const events = [
    { name: 'Idea Pitching', icon: <FaLightbulb />, color: '#f59e0b', category: 'innovation', prize: '₹25,000', participants: '50+', duration: '2 hours' },
    { name: 'Robo Sumo War', icon: <FaRobot />, color: '#ef4444', category: 'robotics', prize: '₹30,000', participants: '30+', duration: '3 hours' },
    { name: 'Circuit Designing', icon: <FaCode />, color: '#10b981', category: 'electronics', prize: '₹20,000', participants: '40+', duration: '4 hours' },
    { name: 'Website Designing', icon: <FaCode />, color: '#3b82f6', category: 'web', prize: '₹35,000', participants: '60+', duration: '6 hours' },
    { name: 'Treasure Hunt', icon: <FaTrophy />, color: '#8b5cf6', category: 'fun', prize: '₹15,000', participants: '100+', duration: '2 hours' },
    { name: 'Technical Quiz', icon: <FaCode />, color: '#06b6d4', category: 'knowledge', prize: '₹18,000', participants: '80+', duration: '1.5 hours' },
    { name: 'Robo Race', icon: <FaRobot />, color: '#f97316', category: 'robotics', prize: '₹28,000', participants: '35+', duration: '3 hours' },
    { name: 'Robo Soccer', icon: <FaRobot />, color: '#22c55e', category: 'robotics', prize: '₹32,000', participants: '45+', duration: '4 hours' }
  ];

  const benefits = [
    { title: 'Leadership & Team Experience', icon: <FaUsers />, description: 'Develop essential leadership skills and work in dynamic teams' },
    { title: 'Network with Industry Experts', icon: <FaUserTie />, description: 'Connect with professionals and industry leaders' },
    { title: 'Learn New Skills & Technologies', icon: <FaCode />, description: 'Gain hands-on experience with cutting-edge technologies' },
    { title: 'Earn Certificates & Swags', icon: <FaTrophy />, description: 'Receive official certificates and exclusive merchandise' },
    { title: 'Be Part of Vibrant Tech Community', icon: <FaUsers />, description: 'Join a thriving community of tech enthusiasts' }
  ];


  const facultyCoordinators = [
    { name: 'Prof. Pallavi', role: 'Prof. Incharge', image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
    { name: 'Dr. Sanjeev Kumar Sajjan', role: 'Prof. Incharge', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
    { name: 'Prof. Surbhi Sakshi', role: 'Prof. Incharge', image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
    { name: 'Prof. Jitendra Kumar', role: 'Prof. Incharge', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' }
  ];

  const studentCoordinators = [
    { name: 'Vishal Kumar', phone: '910219939', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
    { name: 'Rishabh Jain', phone: '7361974071', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
    { name: 'Ritik Gupta', phone: '7870918608', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
    { name: 'Shobhit Rajan', phone: '8252848748', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
    { name: 'Saurav Singh', phone: '7870918608', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' }
  ];

  const eventStats = [
    { number: '500+', label: 'Expected Participants', icon: <FaUsers /> },
    { number: '8', label: 'Competitions', icon: <FaTrophy /> },
    { number: '50+', label: 'Industry Partners', icon: <FaUserTie /> },
    { number: '₹2L+', label: 'Prize Pool', icon: <FaAward /> }
  ];

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <motion.div 
            className="nav-logo"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <FaUniversity className="logo-icon" />
            <div className="logo-text">
              <span className="college-name">GEC Bhojpur</span>
              <span className="event-name">TechYantra</span>
            </div>
          </motion.div>
          
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact for Queries</a>
            <a href="#volunteer" onClick={() => setIsMenuOpen(false)}>Join Us</a>
            <a href="#events" onClick={() => setIsMenuOpen(false)}>Events</a>
          </div>
          
          <div className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-title"
          >
            TechYantra by Robotics Club
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-subtitle"
          >
            🚀 Join the Innovation Revolution
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hero-description"
          >
            Be the face of your Semester — become a volunteer and build something big!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="event-details"
          >
            <div className="event-detail-item">
              <FaClock />
              <span>Date TBA</span>
            </div>
            <div className="event-detail-item">
              <FaClock />
              <span>Time TBA</span>
            </div>
            <div className="event-detail-item">
              <FaMapMarkerAlt />
              <span>GEC Bhojpur Campus</span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hero-buttons"
          >
            <a href="#volunteer" className="btn btn-primary">Register Now</a>
            <a href="#events" className="btn btn-secondary">View Events</a>
          </motion.div>
        </div>
        <div className="hero-background">
          <video 
            autoPlay 
            loop 
            muted={isMuted}
            className="hero-video"
          >
            <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4ff2b87d38afc35f1a9e7c02d&profile_id=139&oauth2_token_id=57447761" type="video/mp4" />
          </video>
          <div className="gradient-overlay"></div>
          <div className="video-controls">
            <button 
              className="control-btn"
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
            </button>
          </div>
        </div>
      </section>

      {/* Coordinators Section */}
      <section id="coordinators" className="team">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Coordinators
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="section-description"
          >
            Faculty Coordinators
          </motion.h3>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="team-grid"
          >
            {facultyCoordinators.map((f, idx) => (
              <div key={idx} className="team-card">
                <div className="team-image">
                  <img src={f.image} alt={f.name} />
                </div>
                <div className="team-info">
                  <h3>{f.name}</h3>
                  <p className="team-role">{f.role}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-description"
            style={{ marginTop: '2rem' }}
          >
            Student Coordinators
          </motion.h3>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="team-grid"
          >
            {studentCoordinators.map((s, idx) => (
              <div key={idx} className="team-card">
                <div className="team-image">
                  <img src={s.image} alt={s.name} />
                </div>
                <div className="team-info">
                  <h3>{s.name}</h3>
                  <p className="team-role">{s.phone}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Slogan Marquee */}
      <div className="marquee">
        <div className="marquee-track">
          <span className="marquee-item">Unleash Your Creativity!</span>
          <span className="marquee-item">Shape the Future of Tech!</span>
          <span className="marquee-item">Network with Innovators!</span>
          <span className="marquee-item">Unleash Your Creativity!</span>
          <span className="marquee-item">Shape the Future of Tech!</span>
          <span className="marquee-item">Network with Innovators!</span>
        </div>
      </div>

      {/* Countdown Timer Section */}
      <section className="countdown-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="countdown-content"
          >
            <h2>Event Countdown</h2>
            <p>TechYantra 2025 is coming soon!</p>
            <div className="countdown-timer">
              <div className="countdown-item">
                <span className="countdown-number">{timeLeft.days}</span>
                <span className="countdown-label">Days</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-number">{timeLeft.hours}</span>
                <span className="countdown-label">Hours</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-number">{timeLeft.minutes}</span>
                <span className="countdown-label">Minutes</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-number">{timeLeft.seconds}</span>
                <span className="countdown-label">Seconds</span>
              </div>
            </div>
            <div className="countdown-actions">
              <a href="#volunteer" className="btn btn-primary">Register Now</a>
              <a href="#events" className="btn btn-secondary">View Events</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* College Photo Section */}
      <section className="college-photo">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="college-content"
          >
            <div className="college-image">
              <img 
                src="/images/gecbhojour.jpg" 
                alt="Government Engineering College Bhojpur Campus" 
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2068&q=80";
                }}
              />
              <div className="image-overlay">
                <div className="overlay-content">
                  <FaUniversity className="overlay-icon" />
                  <h2>Government Engineering College</h2>
                  <p>Bhojpur, Bihar</p>
                  <p>Established in 2019</p>
                </div>
              </div>
            </div>
            <div className="college-info">
              <h2>About Our Institution</h2>
              <p>
                Government Engineering College, Bhojpur is a premier technical institution 
                committed to excellence in engineering education. Our college provides 
                state-of-the-art facilities and fosters innovation through various 
                technical clubs and events.
              </p>
              <div className="college-stats">
                <div className="college-stat">
                  <span className="stat-number">15+</span>
                  <span className="stat-label">Years of Excellence</span>
                </div>
                <div className="college-stat">
                  <span className="stat-number">2000+</span>
                  <span className="stat-label">Students</span>
                </div>
                <div className="college-stat">
                  <span className="stat-number">100+</span>
                  <span className="stat-label">Faculty Members</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Campus Gallery Section */}
      <section className="campus-gallery">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Campus Gallery
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-subtitle"
          >
            Explore our beautiful campus and modern facilities
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="gallery-grid"
          >
            <div className="gallery-item main-gallery-item">
              <img 
                src="/images/gecbhojour.jpg" 
                alt="Main Campus Building" 
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2068&q=80";
                }}
              />
              <div className="gallery-overlay">
                <h3>Main Campus</h3>
                <p>Government Engineering College, Bhojpur</p>
              </div>
            </div>
            
            <div className="gallery-item">
              <img 
                src="/images/file_654f2d61b8402.jpeg" 
                alt="Campus View" 
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
                }}
              />
              <div className="gallery-overlay">
                <h3>Campus View</h3>
              </div>
            </div>
            
            <div className="gallery-item">
              <img 
                src="/images/file_654f2d83767e2.jpg" 
                alt="College Building" 
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
                }}
              />
              <div className="gallery-overlay">
                <h3>Academic Block</h3>
              </div>
            </div>
            
            <div className="gallery-item">
              <img 
                src="/images/file_654f2d9692369.jpg" 
                alt="Campus Facilities" 
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
                }}
              />
              <div className="gallery-overlay">
                <h3>Modern Facilities</h3>
              </div>
            </div>
            
            <div className="gallery-item">
              <img 
                src="/images/file_654f2da6b657f.jpg" 
                alt="Campus Environment" 
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
                }}
              />
              <div className="gallery-overlay">
                <h3>Green Campus</h3>
              </div>
            </div>
            
            <div className="gallery-item">
              <img 
                src="/images/file_66c036810b144-scaled.jpg" 
                alt="Campus Infrastructure" 
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
                }}
              />
              <div className="gallery-overlay">
                <h3>Infrastructure</h3>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="departments-section">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Our Departments
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-subtitle"
          >
            Excellence in Engineering Education
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="departments-grid"
          >
            <div className="department-card">
              <div className="department-icon">
                <FaCode />
              </div>
              <h3>Computer Science Engineering</h3>
              <p>Cutting-edge programming, software development, and computer systems</p>
              <div className="department-stats">
                <span>150+ Students</span>
                <span>15+ Faculty</span>
              </div>
            </div>
            
            <div className="department-card">
              <div className="department-icon">
                <FaRobot />
              </div>
              <h3>Electronics Engineering</h3>
              <p>Circuit design, embedded systems, and electronic devices</p>
              <div className="department-stats">
                <span>120+ Students</span>
                <span>12+ Faculty</span>
              </div>
            </div>
            
            <div className="department-card">
              <div className="department-icon">
                <FaUsers />
              </div>
              <h3>Mechanical Engineering</h3>
              <p>Design, manufacturing, and mechanical systems</p>
              <div className="department-stats">
                <span>100+ Students</span>
                <span>10+ Faculty</span>
              </div>
            </div>
            
            <div className="department-card">
              <div className="department-icon">
                <FaTrophy />
              </div>
              <h3>Civil Engineering</h3>
              <p>Infrastructure, construction, and structural design</p>
              <div className="department-stats">
                <span>80+ Students</span>
                <span>8+ Faculty</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="stats-grid"
          >
            {eventStats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Why Volunteer?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-description"
          >
            Gain leadership experience, collaborate with talented peers, network with industry experts,
            and learn new technologies while making a real impact on campus.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="benefits-grid"
          >
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-card">
                <div className="benefit-icon">{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="events">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Exciting Competitions
          </motion.h2>
          
          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="events-controls"
          >
            <div className="search-box">
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            
            <div className="filter-tabs">
              <button 
                className={`filter-tab ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                All Events
              </button>
              <button 
                className={`filter-tab ${activeTab === 'robotics' ? 'active' : ''}`}
                onClick={() => setActiveTab('robotics')}
              >
                Robotics
              </button>
              <button 
                className={`filter-tab ${activeTab === 'web' ? 'active' : ''}`}
                onClick={() => setActiveTab('web')}
              >
                Web Development
              </button>
              <button 
                className={`filter-tab ${activeTab === 'innovation' ? 'active' : ''}`}
                onClick={() => setActiveTab('innovation')}
              >
                Innovation
              </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="events-grid"
          >
            {events
              .filter(event => 
                (activeTab === 'all' || event.category === activeTab) &&
                event.name.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((event, index) => (
              <motion.div
                key={index}
                className="event-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                style={{ '--event-color': event.color }}
              >
                <div className="event-header">
                  <div className="event-icon" style={{ color: event.color }}>
                    {event.icon}
                  </div>
                  <div className="event-actions">
                    <button 
                      className="action-btn like-btn"
                      onClick={() => toggleLike(event.name)}
                    >
                      {likedEvents.includes(event.name) ? <FaHeart /> : <FaRegHeart />}
                    </button>
                    <button 
                      className="action-btn share-btn"
                      onClick={() => shareEvent(event.name)}
                    >
                      <FaShare />
                    </button>
                  </div>
                </div>
                
                <div className="event-content">
                  <h3>{event.name}</h3>
                  <div className="event-details">
                    <div className="event-detail">
                      <span className="detail-label">Prize Pool:</span>
                      <span className="detail-value">{event.prize}</span>
                    </div>
                    <div className="event-detail">
                      <span className="detail-label">Participants:</span>
                      <span className="detail-value">{event.participants}</span>
                    </div>
                    <div className="event-detail">
                      <span className="detail-label">Duration:</span>
                      <span className="detail-value">{event.duration}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="events-actions"
          >
            <button className="btn btn-primary" onClick={downloadBrochure}>
              <FaDownload />
              Download Brochure
            </button>
          </motion.div>
        </div>
      </section>

      {/* Volunteer Registration Section */}
      <section id="volunteer" className="volunteer">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Become a Volunteer
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-description"
          >
            We are looking for enthusiastic volunteers from each semester to help organize 
            and coordinate this grand tech fest. This is your golden opportunity to gain 
            leadership, teamwork, and technical experience!
          </motion.p>
          
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="volunteer-form"
            onSubmit={handleSubmit}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="semester">Semester *</label>
                <select
                  id="semester"
                  name="semester"
                  value={formData.semester}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Semester</option>
                  <option value="1">1st Semester</option>
                  <option value="2">2nd Semester</option>
                  <option value="3">3rd Semester</option>
                  <option value="4">4th Semester</option>
                  <option value="5">5th Semester</option>
                  <option value="6">6th Semester</option>
                  <option value="7">7th Semester</option>
                  <option value="8">8th Semester</option>
                </select>
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="department">Branch *</label>
              <select
                id="department"
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Branch</option>
                <option value="CSE">Computer Science Engineering</option>
                <option value="ECE">Electronics & Communication Engineering</option>
                <option value="ME">Mechanical Engineering</option>
                <option value="CE">Civil Engineering</option>
                <option value="EE">Electrical Engineering</option>
                <option value="IT">Information Technology</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="experience">Previous Experience (if any)</label>
              <textarea
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleInputChange}
                rows="3"
                placeholder="Describe any previous event organization or technical experience..."
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="motivation">Why do you want to volunteer? *</label>
              <textarea
                id="motivation"
                name="motivation"
                value={formData.motivation}
                onChange={handleInputChange}
                rows="4"
                required
                placeholder="Tell us why you want to be a volunteer and what you hope to gain from this experience..."
              />
            </div>
            
            <button type="submit" className="btn btn-primary submit-btn">
              Submit Application
            </button>
          </motion.form>
        </div>
      </section>


      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            What Our Students Say
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="testimonials-grid"
          >
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"TechYantra was an amazing experience! I learned so much about robotics and got to work with amazing people. The competitions were challenging and fun!"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>Priya Sharma</h4>
                  <span>Computer Science Engineering</span>
                </div>
                <div className="rating">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Being a volunteer at TechYantra helped me develop leadership skills and network with industry professionals. Highly recommended!"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>Rahul Kumar</h4>
                  <span>Electronics Engineering</span>
                </div>
                <div className="rating">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The hackathon and technical events were incredible. I got to showcase my skills and learn from the best. GEC Bhojpur rocks!"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>Anjali Singh</h4>
                  <span>Mechanical Engineering</span>
                </div>
                <div className="rating">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Frequently Asked Questions
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="faq-container"
          >
            <div className={`faq-item ${activeFaq === 0 ? 'active' : ''}`}>
              <div className="faq-question" onClick={() => toggleFaq(0)}>
                <h3>Who can participate in TechYantra 2025?</h3>
                <span className="faq-icon">+</span>
              </div>
              <div className="faq-answer">
                <p>All students from every semester are welcome to participate. Whether you're a coding newbie or a tech expert, we value your enthusiasm and fresh ideas!</p>
              </div>
            </div>
            
            <div className={`faq-item ${activeFaq === 1 ? 'active' : ''}`}>
              <div className="faq-question" onClick={() => toggleFaq(1)}>
                <h3>What events are included in TechYantra?</h3>
                <span className="faq-icon">+</span>
              </div>
              <div className="faq-answer">
                <p>TechYantra includes Idea Pitching, Circuit Designing, Robo Sumo War, Website Designing, Treasure Hunt, Technical Quiz, Robo Race, and Robo Soccer competitions.</p>
              </div>
            </div>
            
            <div className={`faq-item ${activeFaq === 2 ? 'active' : ''}`}>
              <div className="faq-question" onClick={() => toggleFaq(2)}>
                <h3>How can I register as a volunteer?</h3>
                <span className="faq-icon">+</span>
              </div>
              <div className="faq-answer">
                <p>Simply fill out the volunteer registration form on this website with your details including name, email, phone, semester, and branch. Our team will contact you soon!</p>
              </div>
            </div>
            
            <div className={`faq-item ${activeFaq === 3 ? 'active' : ''}`}>
              <div className="faq-question" onClick={() => toggleFaq(3)}>
                <h3>What are the benefits of volunteering?</h3>
                <span className="faq-icon">+</span>
              </div>
              <div className="faq-answer">
                <p>Volunteers gain leadership experience, network with industry experts, learn new technologies, earn certificates and swags, and become part of a vibrant tech community.</p>
              </div>
            </div>
            
            <div className={`faq-item ${activeFaq === 4 ? 'active' : ''}`}>
              <div className="faq-question" onClick={() => toggleFaq(4)}>
                <h3>When and where will TechYantra be held?</h3>
                <span className="faq-icon">+</span>
              </div>
              <div className="faq-answer">
                <p>TechYantra 2025 will be held at Government Engineering College, Bhojpur campus. The exact date and time will be announced soon. Stay tuned for updates!</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Contact for Queries
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="contact-content"
          >
            <div className="contact-info">
              <div className="contact-item">
                <FaPhone className="contact-icon" />
                <div>
                  <h3>Phone</h3>
                  <p>+91 6306057161</p>
                </div>
              </div>
              
              <div className="contact-item">
                <FaEnvelope className="contact-icon" />
                <div>
                  <h3>Email</h3>
                  <p>abudardaansari66@gmail.com</p>
                </div>
              </div>
              
              <div className="contact-item">
                <FaMapMarkerAlt className="contact-icon" />
                <div>
                  <h3>Location</h3>
                  <p>Government Engineering College, Bhojpur</p>
                </div>
              </div>
            </div>
            
            <div className="contact-person">
              <h3>Event Coordinator</h3>
              <p><strong>Abudarda Ansari</strong></p>
              
              <p>Robotics Club GEC Bhojpur</p>
              <div className="contact-details">
                <p><FaPhone /> +91 6306057161</p>
                <p><FaEnvelope /> abudardaansari66@gmail.com</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <FaUniversity className="logo-icon" />
                <div className="footer-logo-text">
                  <span className="college-name">GEC Bhojpur</span>
                  <span className="event-name">TechYantra</span>
                </div>
              </div>
              <p>Empowering students through technology and innovation at Government Engineering College, Bhojpur - A premier institution under Bihar Engineering University, Patna, established in 2019.</p>
            </div>
            
            <div className="footer-section">
              <h3>Quick Links</h3>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#events">Events</a>
              <a href="#team">Team</a>
              <a href="#volunteer">Volunteer</a>
            </div>
            
                        <div className="footer-section">
              <h3>Connect With Us</h3>
              <div className="social-links">
                <a href="https://www.facebook.com/profile.php?id=100075567262133" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></a>
                <a href="https://www.instagram.com/gec_bhojpur_official?igsh=Y2M3ZmZrcmdhYjVo" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
                <a href="https://www.linkedin.com/company/gecbhojpur/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
                <a href="https://www.gecbhojpur.org" target="_blank" rel="noopener noreferrer" aria-label="Website"><FaGlobe /></a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2025 TechYantra. All rights reserved. | Organized by Robotics Club GEC Bhojpur</p>
            <p className="developer-credit">
              <a href="https://www.linkedin.com/in/arjun-k-35990b21b" target="_blank" rel="noopener noreferrer">About Developer</a>
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            className="scroll-top-btn"
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaArrowUp />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
