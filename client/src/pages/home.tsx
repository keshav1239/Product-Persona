import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, 
  Stethoscope, 
  Utensils, 
  Leaf, 
  CheckCircle2, 
  ShieldCheck, 
  HeartHandshake, 
  ChevronRight,
  Menu,
  X,
  Dumbbell,
  Search,
  LogOut,
  Calendar,
  Phone,
  User,
  ArrowRight,
  ShoppingCart
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import heroBg from "@assets/generated_images/abstract_medical_background_texture.png";
import doctorImg from "@assets/generated_images/doctor_consultation_with_patient.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const [, navigate] = useLocation();
  const { isLoggedIn, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showConsultModal, setShowConsultModal] = useState(false);
  const [consultForm, setConsultForm] = useState({ name: "", age: "", mobile: "" });

  const handleCarePathClick = (path: string) => {
    navigate(`/assessment?path=${path}`);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleBookConsultation = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Consultation booked for ${consultForm.name}! Our expert will call you on ${consultForm.mobile} shortly.`);
    setShowConsultModal(false);
    setConsultForm({ name: "", age: "", mobile: "" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-brand-blue/10 selection:text-brand-blue">
      {/* Consultation Modal */}
      <AnimatePresence>
        {showConsultModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[2rem] w-full max-w-md overflow-hidden shadow-2xl"
            >
              <div className="p-8">
                <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center mb-6">
                  <Calendar className="w-6 h-6 text-brand-blue" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Free Consultation</h2>
                <p className="text-muted-foreground mb-8">Speak with our knee care experts to find the right path for you.</p>
                
                <form onSubmit={handleBookConsultation} className="space-y-4 mb-8">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      required
                      type="text"
                      placeholder="Patient Name"
                      value={consultForm.name}
                      onChange={(e) => setConsultForm({...consultForm, name: e.target.value})}
                      className="w-full pl-12 pr-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-brand-blue outline-none"
                    />
                  </div>
                  <div className="relative">
                    <Activity className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      required
                      type="number"
                      placeholder="Age"
                      value={consultForm.age}
                      onChange={(e) => setConsultForm({...consultForm, age: e.target.value})}
                      className="w-full pl-12 pr-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-brand-blue outline-none"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      required
                      type="tel"
                      placeholder="Mobile Number"
                      value={consultForm.mobile}
                      onChange={(e) => setConsultForm({...consultForm, mobile: e.target.value})}
                      className="w-full pl-12 pr-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-brand-blue outline-none"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full py-6 mt-4">
                    Book Free Call
                  </Button>
                  <Button type="button" onClick={() => setShowConsultModal(false)} variant="ghost" className="w-full rounded-full py-6">
                    Cancel
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-xl md:text-2xl text-brand-blue tracking-tight">
              <Activity className="h-6 w-6 text-brand-blue" strokeWidth={2.5} />
              HealNixa
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#options" className="text-sm font-medium text-muted-foreground hover:text-brand-blue transition-colors">Care Options</a>
            <a href="#surgeons" className="text-sm font-medium text-muted-foreground hover:text-brand-blue transition-colors">Surgeons</a>
            <a href="#wellness" className="text-sm font-medium text-muted-foreground hover:text-brand-blue transition-colors">Wellness</a>
            <a href="#alternatives" className="text-sm font-medium text-muted-foreground hover:text-brand-blue transition-colors">Non-Surgical</a>
            <Link href="/products">
              <a className="text-sm font-medium text-muted-foreground hover:text-brand-blue transition-colors">Health Store</a>
            </Link>
            {isLoggedIn && (
              <>
                <Link href="/home2">
                  <a className="text-sm font-bold text-brand-blue hover:underline">My Dashboard</a>
                </Link>
                <Button onClick={handleLogout} variant="ghost" size="sm" className="text-muted-foreground hover:text-brand-blue">
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            )}
            {!isLoggedIn && (
              <Button onClick={() => setShowConsultModal(true)} className="bg-brand-blue hover:bg-brand-blue/90 text-white font-medium px-6 rounded-full shadow-sm hover:shadow-md transition-all">
                Book Free Consultation
              </Button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-muted-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden border-t border-border bg-background px-4 py-4 shadow-lg"
          >
            <div className="flex flex-col p-4 space-y-4">
              <a href="#options" className="text-sm font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>Care Options</a>
              <a href="#surgeons" className="text-sm font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>Surgeons</a>
              <a href="#wellness" className="text-sm font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>Wellness</a>
              <a href="#alternatives" className="text-sm font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>Non-Surgical</a>
              {isLoggedIn && (
                <>
                  <Link href="/home2"><a className="text-sm font-bold py-2">My Dashboard</a></Link>
                  <Button onClick={handleLogout} variant="ghost" size="sm" className="w-full justify-start px-0">
                    <LogOut className="w-4 h-4 mr-2" /> Logout
                  </Button>
                </>
              )}
              <Button onClick={() => { setShowConsultModal(true); setIsMobileMenuOpen(false); }} className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full">
                Book Free Consultation
              </Button>
            </div>
          </motion.div>
        )}
      </nav>

      <main>
        {/* 1. HERO SECTION */}
        <section className="relative pt-16 pb-20 md:pt-28 md:pb-36 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-light/50 to-transparent -z-10" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl -z-10" />

          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl">
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
              >
                <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-semibold uppercase tracking-wider mb-6">
                  One Platform. All Knee Care.
                </motion.div>
                
                <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
                  Choose the <span className="text-brand-blue">right care</span> for your knee — your way.
                </motion.h1>
                
                <motion.p variants={fadeInUp} className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl">
                  Compare surgeons and hospitals, find physiotherapists, dietitians, or explore non-surgical care — all in one place.
                </motion.p>
                
                <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" onClick={() => handleCarePathClick("surgery")} className="bg-brand-blue hover:bg-brand-blue/90 text-white text-base px-10 h-14 rounded-full shadow-lg shadow-brand-blue/20 transition-all">
                    Start Exploring Knee Care
                  </Button>
                  <Button variant="outline" size="lg" className="text-foreground border-border hover:bg-secondary/50 text-base px-8 h-14 rounded-full">
                    Compare Knee Replacement Options
                  </Button>
                </motion.div>

                <motion.div variants={fadeInUp} className="mt-12 flex items-center gap-8 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-brand-green" />
                    <span>No forced journey</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-brand-green" />
                    <span>No hospital bias</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. CARE OPTIONS GRID (Control Panel Feel) */}
        <section id="options" className="py-24 bg-secondary/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What would you like to do today?</h2>
              <p className="text-lg text-muted-foreground">Select any care path based on your current needs.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { 
                  id: "surgery",
                  icon: Stethoscope, 
                  title: "Surgery & Hospitals", 
                  desc: "Compare knee replacement surgeons and hospital facilities transparently.",
                  action: "Compare Surgeons",
                  color: "bg-blue-500"
                },
                { 
                  id: "physio",
                  icon: Dumbbell, 
                  title: "Physiotherapy", 
                  desc: "Find specialist physiotherapists for pre-hab or post-surgery recovery.",
                  action: "Find a Physio",
                  color: "bg-emerald-500"
                },
                { 
                  id: "diet",
                  icon: Utensils, 
                  title: "Diet & Nutrition", 
                  desc: "Connect with dietitians for knee health and inflammatory management.",
                  action: "Find a Dietitian",
                  color: "bg-orange-500"
                },
                { 
                  id: "yoga",
                  icon: Activity, 
                  title: "Yoga & Wellness", 
                  desc: "Consult yoga experts for gentle movement therapy and strength.",
                  action: "Explore Wellness",
                  color: "bg-purple-500"
                },
                { 
                  id: "alternatives",
                  icon: Leaf, 
                  title: "Alternative Care", 
                  desc: "Explore Ayurveda, Naturopathy, or Homeopathy for conservative care.",
                  action: "Explore Alternatives",
                  color: "bg-green-600"
                },
                { 
                  id: "decision",
                  icon: Search, 
                  title: "Decision Support", 
                  desc: "Not sure? Get expert-backed guidance on your options.",
                  action: "Get Guidance",
                  color: "bg-slate-700"
                }
              ].map((card) => (
                <motion.div
                  key={card.id}
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="group cursor-pointer"
                  onClick={() => handleCarePathClick(card.id)}
                >
                  <Card className="h-full border-none shadow-md hover:shadow-2xl transition-all duration-300 bg-white">
                    <CardContent className="p-8 flex flex-col h-full">
                      <div className={`w-14 h-14 rounded-2xl ${card.color} text-white flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                        <card.icon className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-3">{card.title}</h3>
                      <p className="text-muted-foreground mb-8 leading-relaxed flex-grow">
                        {card.desc}
                      </p>
                      <div className="flex items-center text-brand-blue font-bold text-sm group-hover:gap-2 transition-all">
                        {card.action} <ChevronRight className="w-4 h-4" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. KNEE REPLACEMENT (Anchor Section) */}
        <section id="surgeons" className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-2xl aspect-square md:aspect-[4/5] bg-muted">
                  <img 
                    src={doctorImg} 
                    alt="Orthopedic Surgeon" 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-8 left-8 right-8 text-white">
                    <p className="text-sm font-medium uppercase tracking-widest opacity-80 mb-2">Hospital Insights</p>
                    <p className="text-2xl font-bold leading-tight">Data-driven comparisons for better outcomes.</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">Exploring Knee Replacement?</h2>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Compare surgeons and hospitals transparently, without pressure. We help you look at the metrics that actually matter.
                </p>
                <div className="space-y-4 mb-10">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="font-medium">Unbiased clinical performance data</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="font-medium">Patient satisfaction beyond reviews</span>
                  </div>
                </div>
                <Button size="lg" onClick={() => handleCarePathClick("surgery")} className="bg-brand-blue hover:bg-brand-blue/90 text-white px-8 h-14 rounded-full text-lg">
                  Compare Knee Replacement Options
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 4. WELLNESS & SUPPORT CARE */}
        <section id="wellness" className="py-24 bg-brand-light">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Supportive Care for Knee Health</h2>
              <p className="text-xl text-muted-foreground">
                Start anytime — before surgery, after surgery, or without surgery. Choose the support you need right now.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Physiotherapy", icon: Dumbbell, desc: "Specialist rehab to regain mobility and strength." },
                { title: "Dietitian Support", icon: Utensils, desc: "Inflammation-reducing diets for joint health." },
                { title: "Therapeutic Yoga", icon: Activity, desc: "Gentle alignment and flexibility training." }
              ].map((item, i) => (
                <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-border/50 hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleCarePathClick(item.title.toLowerCase().split(' ')[0])}>
                  <item.icon className="w-10 h-10 text-brand-blue mb-6" strokeWidth={1.5} />
                  <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. NON-SURGICAL CARE */}
        <section id="alternatives" className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden relative shadow-2xl">
              <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              
              <div className="grid md:grid-cols-2 gap-12 p-12 md:p-20 items-center relative z-10">
                <div className="text-white">
                  <h2 className="text-3xl md:text-5xl font-bold mb-8">Prefer to Avoid Surgery?</h2>
                  <p className="text-slate-300 text-xl mb-10 leading-relaxed">
                    Explore conservative and alternative care options at your own pace. Ayurveda, Naturopathy, and Homeopathy specialists are here to help.
                  </p>
                  <Button onClick={() => handleCarePathClick("alternatives")} variant="secondary" className="bg-white text-slate-900 hover:bg-slate-100 border-none px-10 h-14 rounded-full text-lg font-bold">
                    Explore Non-Surgical Options
                  </Button>
                </div>
                <div className="hidden md:flex justify-end">
                  <div className="w-72 h-72 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/30 animate-pulse">
                    <Leaf className="w-32 h-32 text-emerald-400" strokeWidth={1} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. TRUST STATEMENTS */}
        <section className="py-24 border-t border-border">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-3 gap-12 text-center">
              <div>
                <div className="w-16 h-16 bg-brand-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Activity className="w-8 h-8 text-brand-blue" />
                </div>
                <h3 className="text-xl font-bold mb-3">No Forced Journey</h3>
                <p className="text-muted-foreground">Select only what you need, when you need it. No rigid steps.</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-brand-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ShieldCheck className="w-8 h-8 text-brand-blue" />
                </div>
                <h3 className="text-xl font-bold mb-3">No Hospital Bias</h3>
                <p className="text-muted-foreground">Purely patient-focused guidance based on objective care data.</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-brand-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ChevronRight className="w-8 h-8 text-brand-blue" />
                </div>
                <h3 className="text-xl font-bold mb-3">Decide Confidently</h3>
                <p className="text-muted-foreground">Get the clarity you need to make the right call for your health.</p>
              </div>
            </div>
          </div>
        </section>

        {/* MEMBERSHIP SECTION - Home Page */}
        <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-blue/10 blur-3xl rounded-full translate-x-1/2"></div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <Badge className="bg-brand-blue text-white border-none mb-6">HEALNIXA MEMBERSHIP</Badge>
                <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">Elevate your recovery with exclusive privileges.</h2>
                <p className="text-xl text-slate-300 mb-10 leading-relaxed">
                  Join 10,000+ members who save an average of ₹5,000/month on knee care consultations, sessions, and products.
                </p>
                <div className="space-y-6 mb-12">
                  {[
                    "20% Flat Discount on all Expert Sessions",
                    "Free Consultations with Dietitians & Physios",
                    "Up to 25% Off on Equipment & Supplements",
                    "Dedicated Personal Care Coordinator"
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="font-medium text-slate-200">{text}</span>
                    </div>
                  ))}
                </div>
                <Link href="/membership">
                  <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90 text-white px-10 h-16 rounded-full text-xl font-bold shadow-2xl shadow-brand-blue/20">
                    Explore Membership Plans
                  </Button>
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-white/5 border-white/10 p-8 hover:bg-white/10 transition-colors">
                  <h3 className="text-4xl font-bold text-brand-blue mb-2">20%</h3>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Off Sessions</p>
                </Card>
                <Card className="bg-white/5 border-white/10 p-8 hover:bg-white/10 transition-colors mt-8">
                  <h3 className="text-4xl font-bold text-emerald-400 mb-2">FREE</h3>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Consults</p>
                </Card>
                <Card className="bg-white/5 border-white/10 p-8 hover:bg-white/10 transition-colors">
                  <h3 className="text-4xl font-bold text-purple-400 mb-2">25%</h3>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Off Store</p>
                </Card>
                <Card className="bg-white/5 border-white/10 p-8 hover:bg-white/10 transition-colors mt-8">
                  <h3 className="text-4xl font-bold text-orange-400 mb-2">24/7</h3>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Support</p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* HEALTH STORE SECTION - Home Page */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">HealNixa Health Store</h2>
                <p className="text-xl text-muted-foreground">Certified knee care products, mobility aids, and joint health supplements delivered to your doorstep.</p>
              </div>
              <Link href="/products">
                <Button variant="outline" size="lg" className="rounded-full border-brand-blue text-brand-blue font-bold px-8 hover:bg-brand-blue hover:text-white transition-all">
                  Browse All Products <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { name: "Knee Support", price: "₹1,299", member: "₹974", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop" },
                { name: "Compression Sleeve", price: "₹850", member: "₹637", img: "https://images.unsplash.com/photo-1598136490941-30d885318abd?w=300&h=300&fit=crop" },
                { name: "Joint Supplements", price: "₹1,450", member: "₹1,087", img: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=300&h=300&fit=crop" },
                { name: "Pain Relief Gel", price: "₹450", member: "₹337", img: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=300&h=300&fit=crop" }
              ].map((item, i) => (
                <Card key={i} className="group cursor-pointer border-border/60 hover:shadow-lg transition-all duration-300">
                  <div className="aspect-square bg-slate-100 overflow-hidden">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <CardContent className="p-4">
                    <h4 className="font-bold mb-2 group-hover:text-brand-blue transition-colors">{item.name}</h4>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold">{item.member}</span>
                      <Badge variant="outline" className="text-[10px] text-emerald-600 border-emerald-200">MEMBER PRICE</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FINAL CTA */}
        <section className="py-32 bg-brand-blue text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue via-brand-blue to-blue-900"></div>
          <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Not sure where to begin?</h2>
            <p className="text-xl text-blue-100 mb-12 opacity-90">
              Explore your options with HealNixa and find the path that feels right for you.
            </p>
            <Button onClick={() => handleCarePathClick("decision")} size="lg" className="bg-white text-brand-blue hover:bg-blue-50 px-12 h-16 rounded-full text-xl font-bold shadow-2xl transition-all hover:scale-105">
              Start Exploring
            </Button>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-50 border-t border-border pt-16 pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <a href="#" className="flex items-center gap-2 font-bold text-xl text-brand-blue mb-4">
                <Activity className="h-6 w-6" />
                HealNixa
              </a>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your trusted discovery platform for end-to-end knee care. Control, clarity, and confidence.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-foreground mb-4">Discovery</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-brand-blue transition-colors">Compare Surgeons</a></li>
                <li><a href="#" className="hover:text-brand-blue transition-colors">Find Physiotherapy</a></li>
                <li><a href="#" className="hover:text-brand-blue transition-colors">Dietitian Care</a></li>
                <li><a href="#" className="hover:text-brand-blue transition-colors">Alternative Options</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-brand-blue transition-colors">Our Approach</a></li>
                <li><a href="#" className="hover:text-brand-blue transition-colors">Data Transparency</a></li>
                <li><a href="#" className="hover:text-brand-blue transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-brand-blue transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-foreground mb-4">Connect</h4>
              <p className="text-sm text-muted-foreground mb-2">care@healnixa.com</p>
              <p className="text-sm text-muted-foreground">+1 (800) KNEE-CARE</p>
            </div>
          </div>
          
          <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} HealNixa. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-brand-blue">Terms of Service</a>
              <a href="#" className="hover:text-brand-blue">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
