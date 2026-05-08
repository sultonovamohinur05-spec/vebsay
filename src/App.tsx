/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  ArrowRight,
  ChevronRight,
  Star,
  CheckCircle,
  Truck,
  ShieldCheck
} from 'lucide-react';

// Types
interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
}

interface Branch {
  city: string;
  address: string;
  phone: string;
}

// Mock Data
const PRODUCTS: Product[] = [
  { 
    id: 1, 
    name: "Lumina Gold Serum", 
    category: "Terini parvarish qilish", 
    price: "450,000 UZS", 
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    id: 2, 
    name: "Velvet Matte Lipstick", 
    category: "Makiyaj", 
    price: "180,000 UZS", 
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    id: 3, 
    name: "Hydrating Rose Mist", 
    category: "Terini parvarish qilish", 
    price: "125,000 UZS", 
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    id: 4, 
    name: "Organic Glow Cream", 
    category: "Namlantiruvchi", 
    price: "320,000 UZS", 
    image: "https://images.unsplash.com/photo-1598440499115-ff929007540f?auto=format&fit=crop&q=80&w=800" 
  },
];

const BRANCHES: Branch[] = [
  { city: "Toshkent", address: "Amir Temur ko'chasi, 15-uy", phone: "+998 71 200 00 00" },
  { city: "Samarqand", address: "Registon Mall, 2-qavat", phone: "+998 66 300 00 00" },
  { city: "Buxoro", address: "Eski shahar markazi, 67-blok", phone: "+998 65 400 00 00" },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen selection:bg-[#c5a059] selection:text-white">
      
      {/* Navigation */}
      <nav 
        id="main-nav"
        className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 py-4 ${
          scrolled ? 'bg-[#fdfbf7]/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button 
            id="logo-button"
            onClick={() => scrollTo('home')} 
            className="text-2xl font-serif font-bold tracking-widest text-[#1a1a1a]"
          >
            LUMINA
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10 text-sm font-medium uppercase tracking-widest">
            <button id="nav-mahsulotlar" onClick={() => scrollTo('products')} className="hover:text-[#c5a059] transition-colors">Mahsulotlar</button>
            <button id="nav-about" onClick={() => scrollTo('about')} className="hover:text-[#c5a059] transition-colors">Biz haqimizda</button>
            <button id="nav-branches" onClick={() => scrollTo('branches')} className="hover:text-[#c5a059] transition-colors">Filliallar</button>
            <button id="nav-contact" onClick={() => scrollTo('contact')} className="hover:text-[#c5a059] transition-colors">Bog'lanish</button>
          </div>

          <div className="flex items-center space-x-6">
            <button id="cart-button" className="relative group p-2">
              <ShoppingBag size={22} className="group-hover:text-[#c5a059] transition-colors" />
              <span className="absolute top-0 right-0 bg-[#c5a059] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </button>
            <button 
              id="menu-toggle"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#fdfbf7] pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-8 text-2xl font-serif text-center">
              <button id="mobile-nav-products" onClick={() => scrollTo('products')}>Mahsulotlar</button>
              <button id="mobile-nav-about" onClick={() => scrollTo('about')}>Biz haqimizda</button>
              <button id="mobile-nav-branches" onClick={() => scrollTo('branches')}>Filliallar</button>
              <button id="mobile-nav-contact" onClick={() => scrollTo('contact')}>Bog'lanish</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            id="hero-image"
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc045bc?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background"
            className="w-full h-full object-cover opacity-30 md:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#fdfbf7] via-[#fdfbf7]/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            id="hero-content"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl"
          >
            <span className="uppercase tracking-[0.3em] text-[#c5a059] text-xs font-semibold mb-6 block">Premium Kolleksiya 2026</span>
            <h1 className="text-6xl md:text-8xl font-serif leading-tight mb-8">
              Tabiiy <br /> <span className="italic text-[#c5a059]">Go'zallik</span> <br /> Sirlari
            </h1>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed font-light max-w-md">
              Har bir ayol noyob va go'zaldir. Biz sizning tabiiy jozibangizni ochib beruvchi premium kosmetika vositalarini taklif etamiz.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <button 
                id="hero-cta-buy"
                onClick={() => scrollTo('products')}
                className="group bg-[#1a1a1a] text-white px-10 py-5 flex items-center justify-center space-x-3 hover:bg-[#c5a059] transition-all duration-500 rounded-sm uppercase text-xs tracking-widest font-bold shadow-xl overflow-hidden relative"
              >
                <ShoppingBag size={18} />
                <span>Sotib olish</span>
              </button>
              <button 
                id="hero-cta-contact"
                onClick={() => scrollTo('contact')}
                className="px-10 py-5 border border-[#1a1a1a]/20 flex items-center justify-center space-x-3 hover:border-[#1a1a1a] transition-all duration-300 rounded-sm uppercase text-xs tracking-widest font-bold text-[#1a1a1a]"
              >
                <span>Bog'lanish</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Feature Icons */}
        <div className="absolute bottom-10 left-0 right-0 hidden lg:block">
          <div className="max-w-7xl mx-auto px-6 flex justify-between border-t border-[#1a1a1a]/5 pt-10">
            <div className="flex items-center space-x-4">
              <Truck size={32} className="text-[#c5a059] font-light" />
              <div>
                <h4 className="text-sm font-bold uppercase tracking-tight">Bepul yetkazib berish</h4>
                <p className="text-xs text-gray-400">1,000,000 UZS dan yuqori buyurtmalarga</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 border-l border-[#1a1a1a]/5 pl-10">
              <ShieldCheck size={32} className="text-[#c5a059]" />
              <div>
                <h4 className="text-sm font-bold uppercase tracking-tight">100% Original</h4>
                <p className="text-xs text-gray-400">Halol va sertifikatlangan mahsulotlar</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 border-l border-[#1a1a1a]/5 pl-10">
              <Star size={32} className="text-[#c5a059]" />
              <div>
                <h4 className="text-sm font-bold uppercase tracking-tight">Premium Sifat</h4>
                <p className="text-xs text-gray-400">Dermatologlar tomonidan tekshirilgan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4 md:space-y-0">
            <div>
              <span className="text-[#c5a059] uppercase tracking-widest text-xs font-bold mb-4 block">Katalog</span>
              <h2 className="text-4xl md:text-5xl font-serif">Eng mashhur vositalarimiz</h2>
            </div>
            <button id="view-all-products" className="group flex items-center space-x-2 text-sm font-bold uppercase tracking-widest border-b border-[#1a1a1a] pb-1 hover:text-[#c5a059] hover:border-[#c5a059] transition-all">
              <span>Barcha mahsulotlar</span>
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {PRODUCTS.map((product) => (
              <motion.div 
                key={product.id}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
                id={`product-card-${product.id}`}
              >
                <div className="relative overflow-hidden aspect-[3/4] mb-6 bg-gray-100 rounded-sm">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <button 
                    id={`buy-now-${product.id}`}
                    className="absolute bottom-0 left-0 right-0 bg-[#1a1a1a] text-white py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 uppercase text-[10px] tracking-[0.2em] font-bold"
                  >
                    Hozir sotib olish
                  </button>
                </div>
                <div className="text-center">
                  <span className="text-[10px] uppercase tracking-widest text-gray-400 mb-2 block">{product.category}</span>
                  <h3 className="text-lg font-serif mb-2 group-hover:text-[#c5a059] transition-colors">{product.name}</h3>
                  <p className="text-sm font-bold text-[#c5a059]">{product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-32 bg-[#fdfbf7] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative" id="about-image-container">
              <div className="aspect-[4/5] relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=1000" 
                  alt="About Lumina"
                  className="w-full h-full object-cover shadow-2xl rounded-sm"
                />
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 border-[20px] border-[#c5a059]/10 z-0 hidden md:block"></div>
              <div className="absolute -bottom-10 -left-10 bg-[#c5a059] text-white p-12 z-20 hidden md:block">
                <p className="text-5xl font-serif mb-2">12+</p>
                <p className="text-xs uppercase tracking-widest font-bold">Yillik tajriba</p>
              </div>
            </div>

            <div id="about-text-content">
              <span className="text-[#c5a059] uppercase tracking-widest text-xs font-bold mb-6 block">Brend Hikoyasi</span>
              <h2 className="text-4xl md:text-6xl font-serif leading-tight mb-8">Go'zallik va Shaffoflik uyg'unligi</h2>
              <p className="text-gray-600 mb-8 leading-relaxed font-light">
                LUMINA 2014-yildan buyon O'zbekiston bozorida ayollarning go'zalligi uchun xizmat qilib kelmoqda. Bizning maqsadimiz — har bir mijozimizga faqatgina sifatli va xavfsiz mahsulotlarni yetkazib berish. 
              </p>
              <p className="text-gray-600 mb-10 leading-relaxed font-light">
                Tabiiy ekstraktlar va ilg'or texnologiyalar yordamida yaratilgan vositalarimiz teringizni ich-ichidan nur taratishiga yordam beradi. Biz nafaqat sotuvchi, balki go'zallik bo'yicha sizning ishonchli maslahatdoshingizmiz.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="flex items-start space-x-3">
                  <CheckCircle size={20} className="text-[#c5a059] mt-1 shrink-0" />
                  <p className="text-sm font-medium">Tabiiy ingrediyentlar</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle size={20} className="text-[#c5a059] mt-1 shrink-0" />
                  <p className="text-sm font-medium">Hayvonlarda sinalmagan</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle size={20} className="text-[#c5a059] mt-1 shrink-0" />
                  <p className="text-sm font-medium">Dermatologik nazorat</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle size={20} className="text-[#c5a059] mt-1 shrink-0" />
                  <p className="text-sm font-medium">Nafis qadoqlash</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branches Section */}
      <section id="branches" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-[#c5a059] uppercase tracking-widest text-xs font-bold mb-4 block">Bizga tashrif buyuring</span>
            <h2 className="text-4xl md:text-5xl font-serif">Bizning Filliallarimiz</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BRANCHES.map((branch, idx) => (
              <div 
                key={idx} 
                id={`branch-card-${idx}`}
                className="group border border-[#1a1a1a]/5 p-12 hover:bg-[#c5a059] transition-all duration-700 hover:shadow-2xl rounded-sm"
              >
                <MapPin size={32} className="text-[#c5a059] mb-8 group-hover:text-white transition-colors" />
                <h3 className="text-2xl font-serif mb-4 group-hover:text-white transition-colors">{branch.city}</h3>
                <p className="text-gray-400 mb-6 group-hover:text-white/80 transition-colors leading-relaxed tracking-wide font-light">
                  {branch.address}
                </p>
                <div className="flex items-center space-x-3 text-[#1a1a1a] font-bold text-sm tracking-widest group-hover:text-white transition-colors">
                  <Phone size={16} />
                  <span>{branch.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-[#fdfbf7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/3" id="contact-info">
              <span className="text-[#c5a059] uppercase tracking-widest text-xs font-bold mb-6 block">Kontakt</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8 italic">Savollaringiz bormi?</h2>
              <p className="text-gray-500 mb-12 font-light leading-relaxed">
                Biz bilan bog'laning va go'zallik maslahatchilarimiz sizga to'g'ri tanlov qilishda yordam berishadi.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center space-x-5">
                  <div className="w-12 h-12 rounded-full border border-[#1a1a1a]/10 flex items-center justify-center text-[#c5a059]">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h5 className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Telefon</h5>
                    <p className="text-lg font-medium">+998 71 500 00 00</p>
                  </div>
                </div>
                <div className="flex items-center space-x-5">
                  <div className="w-12 h-12 rounded-full border border-[#1a1a1a]/10 flex items-center justify-center text-[#c5a059]">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h5 className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Email</h5>
                    <p className="text-lg font-medium">info@lumina.uz</p>
                  </div>
                </div>
                <div className="flex space-x-4 pt-6">
                  <a href="#" className="w-10 h-10 bg-white shadow-sm flex items-center justify-center hover:bg-[#c5a059] hover:text-white transition-all rounded-full"><Instagram size={18} /></a>
                  <a href="#" className="w-10 h-10 bg-white shadow-sm flex items-center justify-center hover:bg-[#c5a059] hover:text-white transition-all rounded-full"><Facebook size={18} /></a>
                </div>
              </div>
            </div>

            <div className="lg:w-2/3 bg-white p-10 md:p-16 shadow-xl rounded-sm" id="contact-form-container">
              <form 
                id="contact-form"
                className="space-y-8" 
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const formData = new FormData(form);
                  const data = {
                    name: formData.get('name'),
                    phone: formData.get('phone'),
                    message: formData.get('message'),
                  };

                  try {
                    const response = await fetch('/api/contact', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(data),
                    });
                    const result = await response.json();
                    if (result.success) {
                      alert(result.message);
                      form.reset();
                    }
                  } catch (error) {
                    console.error("Xatolik:", error);
                    alert("Xabar yuborishda xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.");
                  }
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 px-1">Ismingiz</label>
                    <input 
                      name="name"
                      type="text" 
                      placeholder="Masalan: Mohinur"
                      className="w-full bg-[#fdfbf7] border-b border-[#1a1a1a]/10 px-4 py-4 focus:outline-none focus:border-[#c5a059] transition-all"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 px-1">Telefon raqamingiz</label>
                    <input 
                      name="phone"
                      type="tel" 
                      placeholder="+998 90 000 00 00"
                      className="w-full bg-[#fdfbf7] border-b border-[#1a1a1a]/10 px-4 py-4 focus:outline-none focus:border-[#c5a059] transition-all"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 px-1">Xabaringiz</label>
                  <textarea 
                    name="message"
                    rows={4} 
                    placeholder="Qanday savollaringiz bor?"
                    className="w-full bg-[#fdfbf7] border-b border-[#1a1a1a]/10 px-4 py-4 focus:outline-none focus:border-[#c5a059] transition-all resize-none"
                    required
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  id="submit-contact-form"
                  className="bg-[#1a1a1a] text-white px-12 py-5 rounded-sm uppercase text-xs tracking-widest font-bold hover:bg-[#c5a059] transition-all duration-300 shadow-lg"
                >
                  Yuborish
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-1">
              <h2 className="text-3xl font-serif tracking-widest mb-8">LUMINA</h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-8">
                Go'zallik va nafosat ramzi. Biz bilan o'zingizni yanada ishonchli va yorqin his eting.
              </p>
            </div>
            
            <div>
              <h5 className="text-xs uppercase tracking-[0.2em] font-bold mb-8 text-[#c5a059]">Bo'limlar</h5>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><button onClick={() => scrollTo('home')} className="hover:text-white transition-colors">Bosh sahifa</button></li>
                <li><button onClick={() => scrollTo('products')} className="hover:text-white transition-colors">Kolleksiya</button></li>
                <li><button onClick={() => scrollTo('about')} className="hover:text-white transition-colors">Biz haqimizda</button></li>
                <li><button onClick={() => scrollTo('branches')} className="hover:text-white transition-colors">Filliallar</button></li>
              </ul>
            </div>

            <div>
              <h5 className="text-xs uppercase tracking-[0.2em] font-bold mb-8 text-[#c5a059]">Yordam</h5>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><button className="hover:text-white transition-colors">Yetkazib berish</button></li>
                <li><button className="hover:text-white transition-colors">Qaytarish shartlari</button></li>
                <li><button className="hover:text-white transition-colors">Maxfiylik siyosati</button></li>
                <li><button className="hover:text-white transition-colors">Savollar (FAQ)</button></li>
              </ul>
            </div>

            <div>
              <h5 className="text-xs uppercase tracking-[0.2em] font-bold mb-8 text-[#c5a059]">Yangiliklar</h5>
              <p className="text-xs text-gray-500 mb-6 font-light">Chegirmalar va yangi mahsulotlardan xabardor bo'lish uchun obuna bo'ling.</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Emailingiz" 
                  className="bg-transparent border-b border-white/20 py-2 focus:outline-none focus:border-[#c5a059] flex-1 text-sm font-light"
                />
                <button className="border-b border-white/20 px-2 hover:text-[#c5a059] transition-colors"><ChevronRight size={18} /></button>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-12 flex flex-col md:row justify-between items-center text-[10px] text-gray-500 uppercase tracking-widest space-y-4 md:space-y-0">
            <p>© 2026 LUMINA LUXURY COSMETICS. Barcha huquqlar himoyalangan.</p>
            <div className="flex space-x-8">
              <a href="#" className="hover:text-white transition-colors">Foydalanish shartlari</a>
              <a href="#" className="hover:text-white transition-colors">Cookie sozlamalari</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
