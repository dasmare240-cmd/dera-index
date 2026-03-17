import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scissors, 
  User, 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Twitter, 
  ChevronRight, 
  Star, 
  Menu, 
  X,
  CheckCircle2,
  Sparkles,
  Award,
  ShieldCheck
} from 'lucide-react';

// --- Types ---
interface Service {
  id: string;
  name: string;
  duration: string;
  description: string;
  category: 'Hair' | 'Shave' | 'Spa';
}

// --- Data ---
const SERVICES: Service[] = [
  { id: '1', name: 'Signature Haircut', duration: '45 min', category: 'Hair', description: 'Precision cut tailored to your face shape and style preference.' },
  { id: '2', name: 'Executive Shave', duration: '30 min', category: 'Shave', description: 'Traditional hot towel shave with premium oils and straight razor.' },
  { id: '3', name: 'Beard Sculpting', duration: '20 min', category: 'Shave', description: 'Expert shaping and trimming to enhance your facial structure.' },
  { id: '4', name: 'Deep Tissue Massage', duration: '60 min', category: 'Spa', description: 'Therapeutic massage focusing on deep muscle layers.' },
  { id: '5', name: 'Luxury Facial', duration: '45 min', category: 'Spa', description: 'Rejuvenating skin treatment using high-end organic products.' },
  { id: '6', name: 'The Passion Special', duration: '120 min', category: 'Hair', description: 'Haircut, Shave, and Express Facial combo for the ultimate refresh.' },
];

const GALLERY_IMAGES = [
  { id: 1, title: 'Classic Fade', url: 'https://images.unsplash.com/photo-1621605815841-aa88c82b0248?auto=format&fit=crop&q=80&w=1000' },
  { id: 2, title: 'Textured Crop', url: 'https://images.unsplash.com/photo-1599351431247-f577f5d48c17?auto=format&fit=crop&q=80&w=1000' },
  { id: 3, title: 'Modern Pompadour', url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1000' },
  { id: 4, title: 'Sharp Buzz Cut', url: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=1000' },
  { id: 5, title: 'Slick Back', url: 'https://images.unsplash.com/photo-1593702295094-272a6719511f?auto=format&fit=crop&q=80&w=1000' },
  { id: 6, title: 'Beard & Fade', url: 'https://images.unsplash.com/photo-1536768139911-e290a59011e4?auto=format&fit=crop&q=80&w=1000' },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-onyx/90 backdrop-blur-md py-4 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
            <Scissors className="text-onyx w-6 h-6" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tighter">
            THE <span className="text-gold">PASSION</span>
          </span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['Services', 'About', 'Gallery'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-sm uppercase tracking-widest hover:text-gold transition-colors font-medium"
            >
              {item}
            </a>
          ))}
          <button className="bg-gold text-onyx px-6 py-2 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-gold-light transition-all transform hover:scale-105">
            Book Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-onyx border-t border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {['Services', 'About', 'Gallery'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-lg uppercase tracking-widest"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="bg-gold text-onyx w-full py-3 rounded-lg font-bold uppercase tracking-widest">
              Book Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://ais-pre-wkn6pbbassvadvro63vali-49447496727.europe-west1.run.app/attachment/0" 
          alt="Luxury Barbershop" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-onyx/20 via-onyx/60 to-onyx" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold font-mono text-sm tracking-[0.5em] uppercase mb-4 block">
            Est. 2015 • Premium Grooming
          </span>
          <h1 className="font-serif text-6xl md:text-8xl font-bold mb-6 leading-tight">
            Elevate Your <br />
            <span className="italic text-gold-gradient">Signature Style</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Experience the pinnacle of men's grooming where tradition meets modern luxury. 
            Expert barbers, premium treatments, and an atmosphere of pure sophistication.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-gold text-onyx px-10 py-4 rounded-full font-bold text-lg uppercase tracking-widest hover:bg-gold-light transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              Schedule Appointment
            </button>
            <button className="border border-white/20 hover:border-gold px-10 py-4 rounded-full font-bold text-lg uppercase tracking-widest transition-all">
              View Services
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold opacity-50"
      >
        <ChevronRight className="rotate-90 w-8 h-8" />
      </motion.div>
    </section>
  );
};

const Services = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Hair' | 'Shave' | 'Spa'>('All');

  const filteredServices = activeCategory === 'All' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8" />
          
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['All', 'Hair', 'Shave', 'Spa'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`px-8 py-2 rounded-full text-sm uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                    ? 'bg-gold text-onyx font-bold' 
                    : 'border border-white/10 hover:border-gold/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              key={service.id}
              className="glass-card p-8 rounded-2xl hover:border-gold/30 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold group-hover:text-gold transition-colors">{service.name}</h3>
              </div>
              <p className="text-gray-400 text-sm mb-6 font-light leading-relaxed">
                {service.description}
              </p>
              <div className="flex items-center gap-4 text-xs text-gray-500 uppercase tracking-widest">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {service.duration}
                </div>
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {service.category}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BookingSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    date: '',
    time: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="booking" className="py-24 bg-onyx">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-gold font-mono text-sm tracking-widest uppercase mb-4 block">Reservation</span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold mb-8">Book Your <br />Experience</h2>
          <p className="text-gray-400 mb-12 text-lg font-light leading-relaxed">
            Ready for a transformation? Secure your spot with our master barbers. 
            We recommend booking at least 48 hours in advance for weekend slots.
          </p>
          
          <div className="space-y-6">
            {[
              { icon: <Award className="text-gold" />, title: "Master Barbers", desc: "Over 10 years of experience in luxury grooming." },
              { icon: <ShieldCheck className="text-gold" />, title: "Premium Products", desc: "We use only the finest organic grooming supplies." },
              { icon: <CheckCircle2 className="text-gold" />, title: "Satisfaction Guaranteed", desc: "We don't stop until you're perfectly satisfied." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="mt-1">{item.icon}</div>
                <div>
                  <h4 className="font-bold mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-10 rounded-3xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20"
              >
                <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="text-gold w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Booking Received!</h3>
                <p className="text-gray-400">We'll contact you shortly to confirm your appointment.</p>
              </motion.div>
            ) : (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit} 
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Select Service</label>
                  <select 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors appearance-none"
                    onChange={e => setFormData({...formData, service: e.target.value})}
                  >
                    <option value="" className="bg-onyx">Choose a service...</option>
                    {SERVICES.map(s => <option key={s.id} value={s.id} className="bg-onyx">{s.name}</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Preferred Date</label>
                    <input 
                      required
                      type="date" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                      onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Preferred Time</label>
                    <input 
                      required
                      type="time" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                      onChange={e => setFormData({...formData, time: e.target.value})}
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-gold text-onyx py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-gold-light transition-all mt-4"
                >
                  Confirm Booking
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-onyx">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold font-mono text-sm tracking-widest uppercase mb-4 block">Our Portfolio</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Haircut Styles</h2>
          <div className="w-24 h-1 bg-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img) => (
            <motion.div 
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-white/10"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-onyx via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <div>
                  <h4 className="text-xl font-bold text-gold">{img.title}</h4>
                  <p className="text-sm text-gray-300">Master Craftsmanship</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-onyx border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center">
              <Scissors className="text-onyx w-4 h-4" />
            </div>
            <span className="font-serif text-xl font-bold tracking-tighter">
              THE <span className="text-gold">PASSION</span>
            </span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            Redefining men's grooming since 2015. We combine traditional techniques with modern aesthetics to help you look and feel your absolute best.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-gold">Quick Links</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#booking" className="hover:text-white transition-colors">Book Appointment</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Our Barbers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-gold">Opening Hours</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li className="flex justify-between"><span>Mon - Fri</span> <span>9:00 AM - 8:00 PM</span></li>
            <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 6:00 PM</span></li>
            <li className="flex justify-between"><span>Sunday</span> <span className="text-gold/60 italic">Closed</span></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-gold">Contact Us</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 text-gold shrink-0" />
              <span>123 Luxury Ave, Suite 500<br />New York, NY 10001</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-5 h-5 text-gold shrink-0" />
              <span>+1 (212) 555-0198</span>
            </li>
            <li className="flex gap-3">
              <Clock className="w-5 h-5 text-gold shrink-0" />
              <span>Walk-ins Welcome</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4 text-xs text-gray-600 uppercase tracking-widest">
        <p>© 2026 The Passion Men's Salon & Spa. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-gold selection:text-onyx">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Stats Section */}
        <section className="py-12 bg-onyx border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Happy Clients', value: '15k+' },
              { label: 'Master Barbers', value: '12' },
              { label: 'Years Experience', value: '10+' },
              { label: 'Style Awards', value: '25' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-serif font-bold text-gold mb-1">{stat.value}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <Services />
        
        <Gallery />
        
        {/* Featured Section */}
        <section className="py-24 bg-onyx overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-white/10">
                  <img 
                    src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=2074" 
                    alt="Barber at work" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold/10 rounded-full blur-3xl -z-10" />
                <div className="absolute top-1/2 -translate-y-1/2 -left-8 glass-card p-6 rounded-2xl hidden md:block">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center">
                      <User className="text-onyx" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest">Master Barber</p>
                      <p className="font-bold">Marcus Thorne</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-gold font-mono text-sm tracking-widest uppercase mb-4 block">The Craft</span>
                <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 leading-tight">More Than Just <br />A Haircut</h2>
                <p className="text-gray-400 text-lg mb-8 font-light leading-relaxed">
                  At The Passion, we believe grooming is a form of self-respect. Our master barbers combine decades of tradition with contemporary techniques to create looks that are uniquely yours.
                </p>
                <ul className="space-y-4 mb-10">
                  {[
                    'Bespoke consultations for every client',
                    'Premium imported grooming products',
                    'Complimentary luxury beverage service',
                    'Private VIP grooming suites available'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                      <CheckCircle2 className="text-gold w-5 h-5" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="bg-white text-onyx px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-gold transition-all">
                  Learn Our Story
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        <BookingSection />

        {/* CTA Section */}
        <section className="py-24 bg-onyx relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-gold)_0%,_transparent_70%)] blur-3xl" />
          </div>
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="font-serif text-5xl md:text-7xl font-bold mb-8">Ready for the <br /><span className="text-gold">Passion</span> Experience?</h2>
            <p className="text-gray-400 text-xl mb-12 font-light">
              Join our exclusive circle of gentlemen who settle for nothing but the best.
            </p>
            <button className="bg-gold text-onyx px-12 py-5 rounded-full font-bold text-xl uppercase tracking-widest hover:bg-gold-light transition-all shadow-2xl">
              Book Your Chair Now
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
