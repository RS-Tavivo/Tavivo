import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Users, Heart, Star, Send, MapPin, Phone, Mail, ChefHat, Utensils } from 'lucide-react';

const TavivoWebsite = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: ''
  });
  const [feedbackData, setFeedbackData] = useState({
    name: '',
    rating: 5,
    feedback: '',
    wishes: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleReservation = (e) => {
    e.preventDefault();
    alert(`Vielen Dank für deine Reservierung, ${formData.name}! Wir freuen uns auf deinen Besuch am ${formData.date}.`);
  };

  const handleFeedback = (e) => {
    e.preventDefault();
    alert(`Herzlichen Dank für dein Feedback, ${feedbackData.name}! Deine Meinung ist uns wichtig.`);
  };

  const menuItems = [
    {
      category: 'Vorspeisen',
      items: [
        { name: 'Carpaccio vom Rind', desc: 'Mit Rucola, Parmesan und Trüffelöl', price: 'CHF 18' },
        { name: 'Burrata', desc: 'Mit gerösteten Tomaten und Basilikum-Pesto', price: 'CHF 16' },
        { name: 'Tatar vom Lachs', desc: 'Mit Avocado und Sesam-Dressing', price: 'CHF 19' }
      ]
    },
    {
      category: 'Hauptgänge',
      items: [
        { name: 'Schweizer Rindsfilet', desc: 'Mit Kartoffelgratin und Gemüse der Saison', price: 'CHF 42' },
        { name: 'Zitronenrisotto', desc: 'Mit Jakobsmuscheln und Safran', price: 'CHF 38' },
        { name: 'Vegetarisches Tasting', desc: 'Drei kreative Gemüse-Kreationen', price: 'CHF 34' }
      ]
    },
    {
      category: 'Desserts',
      items: [
        { name: 'Schokoladen-Fondant', desc: 'Mit Vanilleeis und Beerenkompott', price: 'CHF 14' },
        { name: 'Panna Cotta', desc: 'Mit Passionsfrucht und Minze', price: 'CHF 12' },
        { name: 'Käseauswahl', desc: 'Schweizer Käse mit Trauben und Nüssen', price: 'CHF 16' }
      ]
    }
  ];

  const team = [
    { name: 'Sarah Müller', role: 'Küchenchef', specialty: 'Moderne Schweizer Küche' },
    { name: 'Marco Bellini', role: 'Sous Chef', specialty: 'Italienische Pasta' },
    { name: 'Lisa Weber', role: 'Patissière', specialty: 'Dessert-Kreationen' },
    { name: 'Tom Schneider', role: 'Service Manager', specialty: 'Weinberatung' }
  ];

  return (
    <div style={{
      fontFamily: "'Libre Baskerville', serif",
      color: '#2C2C2C',
      backgroundColor: '#FAF8F5',
      overflow: 'hidden'
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Libre+Baskerville:wght@400;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          overflow-x: hidden;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .float {
          animation: float 6s ease-in-out infinite;
        }

        .slide-in {
          animation: slideIn 0.6s ease-out forwards;
        }

        .leaf-decoration {
          position: absolute;
          opacity: 0.1;
          pointer-events: none;
        }

        .interactive-card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 20px 40px rgba(74, 124, 89, 0.2);
        }

        .btn-primary {
          background: linear-gradient(135deg, #4A7C59 0%, #5A9C69 100%);
          transition: all 0.3s ease;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(74, 124, 89, 0.3);
          background: linear-gradient(135deg, #5A9C69 0%, #4A7C59 100%);
        }

        .menu-item {
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .menu-item:hover {
          background: rgba(243, 156, 18, 0.05);
          border-left: 4px solid #F39C12;
          padding-left: 20px;
        }

        input, textarea, select {
          transition: all 0.3s ease;
        }

        input:focus, textarea:focus, select:focus {
          outline: none;
          border-color: #4A7C59;
          box-shadow: 0 0 0 3px rgba(74, 124, 89, 0.1);
        }

        .star-rating {
          cursor: pointer;
          transition: transform 0.2s ease;
        }

        .star-rating:hover {
          transform: scale(1.2);
        }
      `}</style>

      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: isScrolled ? 'rgba(250, 248, 245, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(74, 124, 89, 0.1)' : 'none',
        transition: 'all 0.3s ease',
        padding: '20px 0'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '28px',
            fontWeight: '900',
            color: '#2C2C2C',
            letterSpacing: '2px'
          }}>
            TAVIVO
          </div>
          <div style={{ display: 'flex', gap: '35px' }}>
            {['Home', 'Menü', 'Reservierung', 'Team', 'Feedback'].map((item, idx) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setActiveSection(item.toLowerCase())}
                style={{
                  textDecoration: 'none',
                  color: activeSection === item.toLowerCase() ? '#4A7C59' : '#2C2C2C',
                  fontWeight: activeSection === item.toLowerCase() ? '700' : '400',
                  fontSize: '14px',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  transition: 'all 0.3s ease',
                  borderBottom: activeSection === item.toLowerCase() ? '2px solid #F39C12' : '2px solid transparent',
                  paddingBottom: '5px',
                  animationDelay: `${idx * 0.1}s`
                }}
                className="slide-in"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        background: 'linear-gradient(135deg, #FAF8F5 0%, #F5F2EB 100%)',
        overflow: 'hidden',
        padding: '40px'
      }}>
        {/* Decorative Elements */}
        <div className="leaf-decoration float" style={{
          top: '10%',
          left: '5%',
          width: '150px',
          height: '150px',
          background: 'radial-gradient(circle, rgba(74, 124, 89, 0.15) 0%, transparent 70%)',
          borderRadius: '50%'
        }} />
        <div className="leaf-decoration float" style={{
          bottom: '15%',
          right: '8%',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(243, 156, 18, 0.12) 0%, transparent 70%)',
          borderRadius: '50%',
          animationDelay: '2s'
        }} />

        <div style={{
          textAlign: 'center',
          maxWidth: '900px',
          zIndex: 1
        }}>
          <div className="fade-in-up" style={{
            marginBottom: '40px'
          }}>
            <img 
              src="/mnt/user-data/uploads/TAVIVO_-_Logo_-_25_09_2025.jpg"
              alt="TAVIVO Logo"
              style={{
                maxWidth: '400px',
                width: '100%',
                height: 'auto',
                marginBottom: '30px',
                filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.1))'
              }}
            />
          </div>
          
          <h1 className="fade-in-up" style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '56px',
            fontWeight: '700',
            color: '#2C2C2C',
            marginBottom: '25px',
            lineHeight: '1.2',
            animationDelay: '0.2s'
          }}>
            Wo Wachstum auf<br />Herzlichkeit trifft
          </h1>
          
          <p className="fade-in-up" style={{
            fontSize: '20px',
            color: '#5A5A5A',
            marginBottom: '30px',
            lineHeight: '1.8',
            animationDelay: '0.4s'
          }}>
            Das Experimental LAB der Hotelfachschule Zürich präsentiert:<br />
            <strong>4 Wochen kulinarische Innovation</strong> – Januar bis Februar 2026
          </p>

          <div className="fade-in-up" style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            flexWrap: 'wrap',
            animationDelay: '0.6s'
          }}>
            <a href="#reservierung" className="btn-primary" style={{
              padding: '18px 45px',
              border: 'none',
              borderRadius: '50px',
              color: 'white',
              fontSize: '16px',
              fontWeight: '700',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer'
            }}>
              <Calendar size={20} />
              Jetzt Reservieren
            </a>
            
            <a href="#menü" style={{
              padding: '18px 45px',
              border: '2px solid #4A7C59',
              borderRadius: '50px',
              color: '#4A7C59',
              fontSize: '16px',
              fontWeight: '700',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'transparent',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#4A7C59';
              e.target.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = '#4A7C59';
            }}>
              <Utensils size={20} />
              Unser Menü
            </a>
          </div>

          {/* Info Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            marginTop: '60px'
          }}>
            {[
              { icon: Calendar, text: 'Januar–Februar 2026', color: '#4A7C59' },
              { icon: Users, text: 'Student-Run', color: '#F39C12' },
              { icon: Heart, text: 'Mit Herzlichkeit', color: '#E67E22' }
            ].map((item, idx) => (
              <div key={idx} className="fade-in-up interactive-card" style={{
                background: 'white',
                padding: '30px 20px',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                animationDelay: `${0.8 + idx * 0.1}s`
              }}>
                <item.icon size={32} style={{ color: item.color, marginBottom: '15px' }} />
                <p style={{ fontSize: '15px', fontWeight: '700', color: '#2C2C2C' }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section style={{
        padding: '120px 40px',
        background: 'white',
        position: 'relative'
      }}>
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center'
        }}>
          <div>
            <div style={{
              display: 'inline-block',
              padding: '8px 20px',
              background: 'rgba(74, 124, 89, 0.1)',
              color: '#4A7C59',
              borderRadius: '50px',
              fontSize: '12px',
              fontWeight: '700',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '20px'
            }}>
              Über TAVIVO
            </div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '42px',
              fontWeight: '700',
              color: '#2C2C2C',
              marginBottom: '25px',
              lineHeight: '1.3'
            }}>
              Wir wachsen,<br />entwickeln uns,<br />leben zusammen
            </h2>
            <p style={{
              fontSize: '17px',
              lineHeight: '1.9',
              color: '#5A5A5A',
              marginBottom: '20px'
            }}>
              Unser Logo vereint <strong style={{ color: '#4A7C59' }}>Wachstum</strong>, 
              <strong style={{ color: '#F39C12' }}> Herzlichkeit</strong> und 
              <strong style={{ color: '#2C2C2C' }}> Eleganz</strong>. Die Blätter im "T" und "O" 
              stehen für Lebendigkeit und stetige Entwicklung – wir wachsen wie die Blumen 
              und entwickeln uns immer weiter.
            </p>
            <p style={{
              fontSize: '17px',
              lineHeight: '1.9',
              color: '#5A5A5A'
            }}>
              Die Schleife und Herzen symbolisieren Wärme, Ruhe und Geborgenheit. 
              Mit Herzlichkeit schaffen wir eine Atmosphäre, in der sich alle willkommen 
              und wohlfühlen. Unsere Haltung möchten wir spürbar machen – und sie mit 
              unseren Gästen zusammen leben.
            </p>
          </div>
          
          <div style={{
            background: 'linear-gradient(135deg, #4A7C59 0%, #5A9C69 100%)',
            borderRadius: '20px',
            padding: '50px',
            color: 'white',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '200px',
              height: '200px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '50%'
            }} />
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '28px',
              marginBottom: '30px',
              position: 'relative',
              zIndex: 1
            }}>
              Unsere Werte
            </h3>
            <ul style={{
              listStyle: 'none',
              fontSize: '16px',
              lineHeight: '2.2',
              position: 'relative',
              zIndex: 1
            }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <Heart size={20} style={{ color: '#F39C12', flexShrink: 0 }} />
                Persönlich, individuell, ehrlich
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <Heart size={20} style={{ color: '#F39C12', flexShrink: 0 }} />
                Werteorientiert und wertschätzend
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <Heart size={20} style={{ color: '#F39C12', flexShrink: 0 }} />
                Nähe und individueller Service
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <Heart size={20} style={{ color: '#F39C12', flexShrink: 0 }} />
                Qualität und konstante Entwicklung
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menü" style={{
        padding: '120px 40px',
        background: 'linear-gradient(180deg, #FAF8F5 0%, #F5F2EB 100%)',
        position: 'relative'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '70px' }}>
            <ChefHat size={48} style={{ color: '#4A7C59', marginBottom: '20px' }} />
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '48px',
              fontWeight: '700',
              color: '#2C2C2C',
              marginBottom: '20px'
            }}>
              Unser Menü
            </h2>
            <p style={{
              fontSize: '18px',
              color: '#5A5A5A',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Entdecke unsere kulinarischen Kreationen – 
              mit Liebe zum Detail und regionalen Zutaten zubereitet
            </p>
          </div>

          <div style={{
            display: 'grid',
            gap: '50px'
          }}>
            {menuItems.map((category, catIdx) => (
              <div key={catIdx} style={{
                background: 'white',
                borderRadius: '20px',
                padding: '50px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.06)'
              }}>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '32px',
                  color: '#4A7C59',
                  marginBottom: '35px',
                  borderBottom: '3px solid #F39C12',
                  paddingBottom: '15px',
                  display: 'inline-block'
                }}>
                  {category.category}
                </h3>
                
                <div style={{ display: 'grid', gap: '25px' }}>
                  {category.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="menu-item" style={{
                      padding: '20px',
                      borderLeft: '2px solid transparent',
                      borderRadius: '5px'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: '8px'
                      }}>
                        <h4 style={{
                          fontSize: '20px',
                          fontWeight: '700',
                          color: '#2C2C2C'
                        }}>
                          {item.name}
                        </h4>
                        <span style={{
                          fontSize: '20px',
                          fontWeight: '700',
                          color: '#F39C12',
                          whiteSpace: 'nowrap',
                          marginLeft: '20px'
                        }}>
                          {item.price}
                        </span>
                      </div>
                      <p style={{
                        fontSize: '15px',
                        color: '#7A7A7A',
                        lineHeight: '1.6'
                      }}>
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: '50px',
            textAlign: 'center',
            padding: '40px',
            background: 'rgba(74, 124, 89, 0.05)',
            borderRadius: '15px',
            border: '2px dashed #4A7C59'
          }}>
            <p style={{
              fontSize: '16px',
              color: '#2C2C2C',
              fontWeight: '700',
              marginBottom: '10px'
            }}>
              Hinweis: Dies ist ein Beispielmenü
            </p>
            <p style={{ fontSize: '14px', color: '#5A5A5A' }}>
              Das finale Menü wird von unseren Studierenden kreiert und kurz vor Start bekannt gegeben
            </p>
          </div>
        </div>
      </section>

      {/* Reservation & Event Section */}
      <section id="reservierung" style={{
        padding: '120px 40px',
        background: 'white'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '60px',
            alignItems: 'start'
          }}>
            {/* Reservation Form */}
            <div>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '42px',
                fontWeight: '700',
                color: '#2C2C2C',
                marginBottom: '20px'
              }}>
                Reserviere deinen Tisch
              </h2>
              <p style={{
                fontSize: '17px',
                color: '#5A5A5A',
                marginBottom: '40px',
                lineHeight: '1.8'
              }}>
                Sichere dir jetzt einen Platz für ein unvergessliches kulinarisches Erlebnis. 
                Wir freuen uns auf deinen Besuch!
              </p>

              <form onSubmit={handleReservation} style={{ display: 'grid', gap: '25px' }}>
                <input
                  type="text"
                  placeholder="Dein Name *"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  style={{
                    padding: '18px 20px',
                    border: '2px solid #E5E5E5',
                    borderRadius: '10px',
                    fontSize: '16px',
                    fontFamily: "'Libre Baskerville', serif"
                  }}
                />
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <input
                    type="email"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    style={{
                      padding: '18px 20px',
                      border: '2px solid #E5E5E5',
                      borderRadius: '10px',
                      fontSize: '16px',
                      fontFamily: "'Libre Baskerville', serif"
                    }}
                  />
                  <input
                    type="tel"
                    placeholder="Telefon *"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    required
                    style={{
                      padding: '18px 20px',
                      border: '2px solid #E5E5E5',
                      borderRadius: '10px',
                      fontSize: '16px',
                      fontFamily: "'Libre Baskerville', serif"
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    required
                    style={{
                      padding: '18px 20px',
                      border: '2px solid #E5E5E5',
                      borderRadius: '10px',
                      fontSize: '16px',
                      fontFamily: "'Libre Baskerville', serif"
                    }}
                  />
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    required
                    style={{
                      padding: '18px 20px',
                      border: '2px solid #E5E5E5',
                      borderRadius: '10px',
                      fontSize: '16px',
                      fontFamily: "'Libre Baskerville', serif"
                    }}
                  />
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({...formData, guests: e.target.value})}
                    style={{
                      padding: '18px 20px',
                      border: '2px solid #E5E5E5',
                      borderRadius: '10px',
                      fontSize: '16px',
                      fontFamily: "'Libre Baskerville', serif"
                    }}
                  >
                    {[1,2,3,4,5,6,7,8].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'Personen'}</option>
                    ))}
                  </select>
                </div>

                <textarea
                  placeholder="Besondere Wünsche oder Anmerkungen..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows="4"
                  style={{
                    padding: '18px 20px',
                    border: '2px solid #E5E5E5',
                    borderRadius: '10px',
                    fontSize: '16px',
                    fontFamily: "'Libre Baskerville', serif",
                    resize: 'vertical'
                  }}
                />

                <button type="submit" className="btn-primary" style={{
                  padding: '20px',
                  border: 'none',
                  borderRadius: '10px',
                  color: 'white',
                  fontSize: '16px',
                  fontWeight: '700',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px'
                }}>
                  <Calendar size={20} />
                  Reservierung abschicken
                </button>
              </form>
            </div>

            {/* Event Info */}
            <div>
              <div style={{
                background: 'linear-gradient(135deg, #F39C12 0%, #E67E22 100%)',
                borderRadius: '20px',
                padding: '50px',
                color: 'white',
                marginBottom: '30px',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-80px',
                  right: '-80px',
                  width: '250px',
                  height: '250px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '50%'
                }} />
                
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '32px',
                  marginBottom: '25px',
                  position: 'relative',
                  zIndex: 1
                }}>
                  Event Information
                </h3>
                
                <div style={{
                  fontSize: '16px',
                  lineHeight: '1.8',
                  position: 'relative',
                  zIndex: 1
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                    <Calendar size={24} style={{ flexShrink: 0 }} />
                    <div>
                      <strong>Zeitraum</strong><br />
                      Januar – Februar 2026<br />
                      4 Wochen kulinarisches Erlebnis
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                    <Clock size={24} style={{ flexShrink: 0 }} />
                    <div>
                      <strong>Öffnungszeiten</strong><br />
                      Mo–Fr: 18:00–22:00 Uhr<br />
                      Sa: 17:00–23:00 Uhr
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                    <MapPin size={24} style={{ flexShrink: 0 }} />
                    <div>
                      <strong>Location</strong><br />
                      Hotelfachschule Zürich<br />
                      Zürich, Schweiz
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <Users size={24} style={{ flexShrink: 0 }} />
                    <div>
                      <strong>Kapazität</strong><br />
                      Max. 50 Gäste pro Abend<br />
                      Reservierung empfohlen
                    </div>
                  </div>
                </div>
              </div>

              <div style={{
                background: '#FAF8F5',
                borderRadius: '15px',
                padding: '35px',
                border: '2px solid #E5E5E5'
              }}>
                <h4 style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#2C2C2C',
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  <Phone size={20} style={{ color: '#4A7C59' }} />
                  Kontakt
                </h4>
                <div style={{ fontSize: '15px', color: '#5A5A5A', lineHeight: '2' }}>
                  <div style={{ marginBottom: '10px' }}>
                    <strong>Telefon:</strong> +41 44 XXX XX XX
                  </div>
                  <div style={{ marginBottom: '10px' }}>
                    <strong>Email:</strong> tavivo@hfz.ch
                  </div>
                  <div>
                    <strong>Instagram:</strong> @tavivo_hfz
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" style={{
        padding: '120px 40px',
        background: 'linear-gradient(180deg, #F5F2EB 0%, #FAF8F5 100%)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '70px' }}>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '48px',
              fontWeight: '700',
              color: '#2C2C2C',
              marginBottom: '20px'
            }}>
              Unser Team
            </h2>
            <p style={{
              fontSize: '18px',
              color: '#5A5A5A',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Lerne die kreativen Köpfe hinter TAVIVO kennen – 
              Studierende mit Leidenschaft für die Gastronomie
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '35px'
          }}>
            {team.map((member, idx) => (
              <div key={idx} className="interactive-card" style={{
                background: 'white',
                borderRadius: '20px',
                padding: '40px 30px',
                textAlign: 'center',
                boxShadow: '0 5px 25px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease'
              }}>
                <div style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${idx % 2 === 0 ? '#4A7C59' : '#F39C12'} 0%, ${idx % 2 === 0 ? '#5A9C69' : '#E67E22'} 100%)`,
                  margin: '0 auto 25px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '36px',
                  color: 'white',
                  fontWeight: '700'
                }}>
                  {member.name.charAt(0)}
                </div>
                <h3 style={{
                  fontSize: '22px',
                  fontWeight: '700',
                  color: '#2C2C2C',
                  marginBottom: '8px'
                }}>
                  {member.name}
                </h3>
                <p style={{
                  fontSize: '15px',
                  color: '#4A7C59',
                  fontWeight: '700',
                  marginBottom: '12px'
                }}>
                  {member.role}
                </p>
                <p style={{
                  fontSize: '14px',
                  color: '#7A7A7A',
                  lineHeight: '1.6'
                }}>
                  Spezialisiert auf {member.specialty}
                </p>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: '60px',
            textAlign: 'center',
            padding: '40px',
            background: 'white',
            borderRadius: '15px',
            boxShadow: '0 5px 20px rgba(0,0,0,0.06)'
          }}>
            <p style={{
              fontSize: '16px',
              color: '#2C2C2C',
              lineHeight: '1.8'
            }}>
              <strong>Hinweis:</strong> Die finalen Team-Mitglieder werden kurz vor Start bekannt gegeben. 
              Alle Positionen werden von talentierten Studierenden der HFZ besetzt.
            </p>
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section id="feedback" style={{
        padding: '120px 40px',
        background: 'white'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '48px',
              fontWeight: '700',
              color: '#2C2C2C',
              marginBottom: '20px'
            }}>
              Deine Meinung zählt
            </h2>
            <p style={{
              fontSize: '18px',
              color: '#5A5A5A',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Teile deine Erfahrung mit uns und hilf uns, 
              noch besser zu werden. Dein Feedback ist Gold wert!
            </p>
          </div>

          <form onSubmit={handleFeedback} style={{
            background: '#FAF8F5',
            borderRadius: '20px',
            padding: '50px',
            boxShadow: '0 5px 25px rgba(0,0,0,0.06)'
          }}>
            <div style={{ marginBottom: '35px' }}>
              <label style={{
                display: 'block',
                fontSize: '16px',
                fontWeight: '700',
                color: '#2C2C2C',
                marginBottom: '15px'
              }}>
                Dein Name
              </label>
              <input
                type="text"
                value={feedbackData.name}
                onChange={(e) => setFeedbackData({...feedbackData, name: e.target.value})}
                required
                style={{
                  width: '100%',
                  padding: '18px 20px',
                  border: '2px solid #E5E5E5',
                  borderRadius: '10px',
                  fontSize: '16px',
                  fontFamily: "'Libre Baskerville', serif",
                  background: 'white'
                }}
              />
            </div>

            <div style={{ marginBottom: '35px' }}>
              <label style={{
                display: 'block',
                fontSize: '16px',
                fontWeight: '700',
                color: '#2C2C2C',
                marginBottom: '15px'
              }}>
                Wie war dein Erlebnis?
              </label>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                {[1,2,3,4,5].map(star => (
                  <Star
                    key={star}
                    size={40}
                    className="star-rating"
                    style={{
                      fill: star <= feedbackData.rating ? '#F39C12' : 'none',
                      stroke: star <= feedbackData.rating ? '#F39C12' : '#E5E5E5',
                      strokeWidth: 2
                    }}
                    onClick={() => setFeedbackData({...feedbackData, rating: star})}
                  />
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '35px' }}>
              <label style={{
                display: 'block',
                fontSize: '16px',
                fontWeight: '700',
                color: '#2C2C2C',
                marginBottom: '15px'
              }}>
                Dein Feedback
              </label>
              <textarea
                value={feedbackData.feedback}
                onChange={(e) => setFeedbackData({...feedbackData, feedback: e.target.value})}
                required
                rows="5"
                placeholder="Was hat dir gefallen? Was können wir verbessern?"
                style={{
                  width: '100%',
                  padding: '18px 20px',
                  border: '2px solid #E5E5E5',
                  borderRadius: '10px',
                  fontSize: '16px',
                  fontFamily: "'Libre Baskerville', serif",
                  resize: 'vertical',
                  background: 'white'
                }}
              />
            </div>

            <div style={{ marginBottom: '35px' }}>
              <label style={{
                display: 'block',
                fontSize: '16px',
                fontWeight: '700',
                color: '#2C2C2C',
                marginBottom: '15px'
              }}>
                Besondere Wünsche für die Zukunft?
              </label>
              <textarea
                value={feedbackData.wishes}
                onChange={(e) => setFeedbackData({...feedbackData, wishes: e.target.value})}
                rows="3"
                placeholder="Welche Gerichte würdest du gerne sehen? Welche Events würden dich interessieren?"
                style={{
                  width: '100%',
                  padding: '18px 20px',
                  border: '2px solid #E5E5E5',
                  borderRadius: '10px',
                  fontSize: '16px',
                  fontFamily: "'Libre Baskerville', serif",
                  resize: 'vertical',
                  background: 'white'
                }}
              />
            </div>

            <button type="submit" className="btn-primary" style={{
              width: '100%',
              padding: '20px',
              border: 'none',
              borderRadius: '10px',
              color: 'white',
              fontSize: '16px',
              fontWeight: '700',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}>
              <Send size={20} />
              Feedback absenden
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: 'linear-gradient(135deg, #2C2C2C 0%, #1A1A1A 100%)',
        color: 'white',
        padding: '80px 40px 40px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-100px',
          left: '-100px',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(74, 124, 89, 0.15) 0%, transparent 70%)',
          borderRadius: '50%'
        }} />
        
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '50px',
            marginBottom: '60px'
          }}>
            <div>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '28px',
                marginBottom: '20px'
              }}>
                TAVIVO
              </h3>
              <p style={{
                fontSize: '15px',
                lineHeight: '1.8',
                color: 'rgba(255,255,255,0.7)',
                marginBottom: '25px'
              }}>
                Wo Wachstum auf Herzlichkeit trifft. 
                Ein studentisches Projekt der Hotelfachschule Zürich.
              </p>
              <div style={{
                display: 'flex',
                gap: '15px',
                alignItems: 'center'
              }}>
                {['Instagram', 'Facebook', 'TikTok'].map(social => (
                  <a key={social} href="#" style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '12px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#4A7C59';
                    e.target.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255,255,255,0.1)';
                    e.target.style.transform = 'translateY(0)';
                  }}>
                    {social.charAt(0)}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{
                fontSize: '18px',
                fontWeight: '700',
                marginBottom: '20px'
              }}>
                Quick Links
              </h4>
              <div style={{ display: 'grid', gap: '12px' }}>
                {['Home', 'Menü', 'Reservierung', 'Team', 'Feedback'].map(link => (
                  <a key={link} href={`#${link.toLowerCase()}`} style={{
                    color: 'rgba(255,255,255,0.7)',
                    textDecoration: 'none',
                    fontSize: '15px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#4A7C59';
                    e.target.style.paddingLeft = '10px';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = 'rgba(255,255,255,0.7)';
                    e.target.style.paddingLeft = '0';
                  }}>
                    {link}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{
                fontSize: '18px',
                fontWeight: '700',
                marginBottom: '20px'
              }}>
                Kontakt
              </h4>
              <div style={{ display: 'grid', gap: '15px', fontSize: '15px', color: 'rgba(255,255,255,0.7)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <MapPin size={18} style={{ color: '#4A7C59', flexShrink: 0 }} />
                  <span>Hotelfachschule Zürich, Schweiz</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Phone size={18} style={{ color: '#4A7C59', flexShrink: 0 }} />
                  <span>+41 44 XXX XX XX</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Mail size={18} style={{ color: '#4A7C59', flexShrink: 0 }} />
                  <span>tavivo@hfz.ch</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: '30px',
            textAlign: 'center',
            fontSize: '14px',
            color: 'rgba(255,255,255,0.5)'
          }}>
            <p style={{ marginBottom: '10px' }}>
              © 2026 TAVIVO - Ein Projekt der Hotelfachschule Zürich
            </p>
            <p>
              Made with <Heart size={14} style={{ color: '#F39C12', display: 'inline', verticalAlign: 'middle' }} /> by HFZ Students
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TavivoWebsite;