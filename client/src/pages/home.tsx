import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Activity, 
  Stethoscope, 
  Utensils, 
  Leaf, 
  CheckCircle2, 
  ShieldCheck, 
  HeartHandshake, 
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-brand-blue/10 selection:text-brand-blue">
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
            <a href="#journey" className="text-sm font-medium text-muted-foreground hover:text-brand-blue transition-colors">How it Works</a>
            <a href="#surgeons" className="text-sm font-medium text-muted-foreground hover:text-brand-blue transition-colors">Surgeons</a>
            <a href="#recovery" className="text-sm font-medium text-muted-foreground hover:text-brand-blue transition-colors">Recovery</a>
            <a href="#alternatives" className="text-sm font-medium text-muted-foreground hover:text-brand-blue transition-colors">Non-Surgical</a>
            <Button className="bg-brand-blue hover:bg-brand-blue/90 text-white font-medium px-6 rounded-full shadow-sm hover:shadow-md transition-all">
              Start Your Care Journey
            </Button>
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
            className="md:hidden border-t border-border bg-background px-4 py-4 space-y-4 shadow-lg"
          >
            <a href="#journey" className="block text-sm font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>How it Works</a>
            <a href="#surgeons" className="block text-sm font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>Surgeons</a>
            <a href="#recovery" className="block text-sm font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>Recovery</a>
            <a href="#alternatives" className="block text-sm font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>Non-Surgical</a>
            <Button className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full">
              Start Your Care Journey
            </Button>
          </motion.div>
        )}
      </nav>

      <main>
        {/* 1. HERO SECTION */}
        <section className="relative pt-12 pb-20 md:pt-24 md:pb-32 overflow-hidden">
          {/* Subtle background element */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-light/50 to-transparent -z-10" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl -z-10" />

          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              
              {/* Left Content */}
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="max-w-2xl"
              >
                <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-semibold uppercase tracking-wider mb-6">
                  <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
                  Guided Knee Care
                </motion.div>
                
                <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.15] mb-6">
                  Make the <span className="text-brand-blue">right decision</span> for knee pain — with expert guidance.
                </motion.h1>
                
                <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
                  Compare knee replacement surgeons, plan recovery care, or explore non-surgical options — all in one guided platform.
                </motion.p>
                
                <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90 text-white text-base px-8 h-12 rounded-full shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/30 transition-all">
                    Start Your Care Journey
                  </Button>
                  <Button variant="outline" size="lg" className="text-foreground border-border hover:bg-secondary/50 text-base px-8 h-12 rounded-full">
                    Compare Options
                  </Button>
                </motion.div>
                
                <motion.div variants={fadeInUp} className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-green" />
                    <span>Patient-first guidance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-green" />
                    <span>No hospital bias</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Content: Journey Visualization */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative hidden lg:block"
              >
                <div className="relative z-10 bg-white/80 backdrop-blur-sm border border-white/20 p-8 rounded-2xl shadow-2xl">
                  <h3 className="text-lg font-semibold text-brand-blue mb-6 flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Your Personal Care Path
                  </h3>
                  
                  <div className="space-y-0 relative">
                    {/* Vertical Line */}
                    <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-brand-blue/20 via-brand-blue/20 to-transparent" />

                    {/* Steps */}
                    {[
                      { title: "Diagnosis & Decision", desc: "Compare surgery vs. conservative care", active: true },
                      { title: "Surgeon Selection", desc: "View outcomes, not just ratings", active: false },
                      { title: "Pre-Hab Planning", desc: "Prepare your body for recovery", active: false },
                      { title: "Post-Op Recovery", desc: "Physio, diet, and home care", active: false },
                    ].map((step, i) => (
                      <div key={i} className="relative flex gap-6 pb-8 last:pb-0 group">
                        <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center shrink-0 border-4 transition-all duration-500 ${step.active ? 'bg-brand-blue border-white shadow-lg scale-110' : 'bg-white border-muted shadow-sm group-hover:border-brand-blue/30'}`}>
                          {step.active ? (
                            <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                          ) : (
                            <div className="w-2.5 h-2.5 bg-muted-foreground/30 rounded-full" />
                          )}
                        </div>
                        <div className={`pt-2 transition-opacity duration-500 ${step.active ? 'opacity-100' : 'opacity-60 group-hover:opacity-90'}`}>
                          <h4 className={`text-base font-semibold ${step.active ? 'text-brand-blue' : 'text-foreground'}`}>{step.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-6 border-t border-border/50 text-center">
                    <p className="text-sm text-muted-foreground">HealNixa guides you at every step.</p>
                  </div>
                </div>
                
                {/* Decorative BG elements behind the card */}
                <div className="absolute top-10 -right-10 w-64 h-64 bg-brand-green/10 rounded-full blur-3xl -z-10" />
                <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-brand-blue/10 rounded-full blur-3xl -z-10" />
              </motion.div>

            </div>
          </div>
        </section>

        {/* 2. CARE JOURNEY (Horizontal Flow) */}
        <section id="journey" className="py-20 bg-secondary/30 border-y border-border/40">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-blue mb-4">One Knee Problem. Multiple Paths.</h2>
              <p className="text-lg text-muted-foreground">We don't just book appointments. We guide your entire journey from confusion to recovery.</p>
            </div>

            <div className="relative">
              {/* Connecting Line (Desktop) */}
              <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-brand-blue/20 to-transparent" />
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                {[
                  { icon: Activity, title: "Decision", desc: "Surgery or Conservative?" },
                  { icon: Stethoscope, title: "Preparation", desc: "Pre-hab & Surgeon Choice" },
                  { icon: HeartHandshake, title: "Recovery", desc: "Post-op Physio & Care" },
                  { icon: Leaf, title: "Alternatives", desc: "Non-Surgical Paths" },
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col items-center text-center group"
                  >
                    <div className="w-24 h-24 rounded-full bg-white border border-border shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-brand-blue/30 group-hover:shadow-md transition-all duration-300">
                      <item.icon className="w-8 h-8 text-brand-blue" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. KNEE REPLACEMENT (Anchor) */}
        <section id="surgeons" className="py-24 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="order-2 md:order-1 relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-muted group">
                   <img 
                    src={doctorImg} 
                    alt="Doctor consultation" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/90 to-transparent/0 flex items-end p-8">
                    <div className="text-white transform translate-y-0 transition-transform">
                      <p className="font-bold text-lg">Dr. Sarah & Team</p>
                      <p className="text-white/80 text-sm">Top Rated Specialists</p>
                    </div>
                  </div>
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl border border-border/50 max-w-[200px]">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-5 h-5 text-brand-green" />
                    <span className="font-bold text-xs uppercase tracking-wide text-muted-foreground">Verified</span>
                  </div>
                  <p className="text-sm font-medium">Outcomes based data, not just reviews.</p>
                </div>
              </div>

              <div className="order-1 md:order-2">
                <div className="inline-block px-3 py-1 rounded-full bg-blue-50 text-brand-blue text-xs font-semibold uppercase tracking-wider mb-4">
                  Surgical Care
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Knee Replacement, <br />Explained Clearly.</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Choosing a surgeon is the most critical part of your journey. We go beyond star ratings to show you experience, approach, and hospital facilities.
                </p>
                
                <ul className="space-y-4 mb-10">
                  {[
                    "Verified surgeon experience & case history",
                    "Transparent hospital facility comparisons",
                    "Dedicated recovery support availability",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>

                <Button className="bg-brand-blue hover:bg-brand-blue/90 text-white px-8 py-6 rounded-full text-base shadow-lg shadow-brand-blue/10">
                  Compare Knee Replacement Surgeons
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 4. RECOVERY & SUPPORT */}
        <section id="recovery" className="py-24 bg-secondary/20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Recovery Is as Important as Surgery</h2>
              <p className="text-lg text-muted-foreground">HealNixa helps you plan recovery early — not as an afterthought.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { 
                  icon: Activity, 
                  title: "Physiotherapy", 
                  desc: "Personalized rehab plans designed by experts to regain mobility faster." 
                },
                { 
                  icon: Utensils, 
                  title: "Diet & Nutrition", 
                  desc: "Anti-inflammatory diet plans to support healing and manage weight." 
                },
                { 
                  icon: HeartHandshake, 
                  title: "Rehab Yoga", 
                  desc: "Gentle movement therapy to build strength and flexibility safely." 
                }
              ].map((card, i) => (
                <Card key={i} className="border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-8 flex flex-col items-center text-center h-full">
                    <div className="w-16 h-16 rounded-2xl bg-brand-blue/5 text-brand-blue flex items-center justify-center mb-6">
                      <card.icon className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{card.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {card.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 5. NON-SURGICAL OPTIONS */}
        <section id="alternatives" className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="bg-brand-blue rounded-3xl overflow-hidden shadow-2xl relative">
              <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="absolute -left-20 -top-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
              
              <div className="grid md:grid-cols-2 gap-12 p-12 md:p-20 relative z-10 items-center">
                <div className="text-white">
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Not Everyone Needs Surgery.</h2>
                  <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                    Explore conservative options before making a major decision. We help you connect with verified practitioners for holistic healing.
                  </p>
                  <div className="flex flex-wrap gap-3 mb-10">
                    {["Ayurveda", "Naturopathy", "Homeopathy", "Therapeutic Yoga"].map((tag, i) => (
                      <span key={i} className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-medium text-white">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button variant="secondary" className="bg-white text-brand-blue hover:bg-blue-50 border-none px-8 py-6 rounded-full text-base font-semibold">
                    Explore Non-Surgical Care
                  </Button>
                </div>
                
                <div className="hidden md:flex justify-end">
                   <div className="w-64 h-64 relative">
                      <div className="absolute inset-0 bg-gradient-to-tr from-brand-green/20 to-white/20 rounded-full animate-pulse blur-2xl"></div>
                      <Leaf className="w-full h-full text-white/90 drop-shadow-lg relative z-10 p-12" strokeWidth={1} />
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. TRUST & POSITIONING */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-2xl font-bold text-brand-blue mb-12">Why thousands trust HealNixa</h2>
            <div className="grid md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-border/50">
              <div className="px-4 py-4">
                <h3 className="font-bold text-lg text-foreground mb-2">Patient-first Guidance</h3>
                <p className="text-muted-foreground text-sm">We prioritize your health outcomes over hospital revenue.</p>
              </div>
              <div className="px-4 py-4">
                <h3 className="font-bold text-lg text-foreground mb-2">No Hospital Bias</h3>
                <p className="text-muted-foreground text-sm">Neutral recommendations based on expertise and data.</p>
              </div>
              <div className="px-4 py-4">
                <h3 className="font-bold text-lg text-foreground mb-2">Outcome Focused</h3>
                <p className="text-muted-foreground text-sm">We track long-term recovery, not just successful bookings.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FINAL CTA */}
        <section className="py-24 bg-white text-center">
          <div className="container mx-auto px-4 md:px-6 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Unsure which path is right?</h2>
            <p className="text-xl text-muted-foreground mb-10">Let HealNixa guide your decision with clarity and confidence.</p>
            <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90 text-white text-lg px-10 h-14 rounded-full shadow-xl shadow-brand-blue/25 hover:scale-105 transition-all duration-300">
              Start Your Care Journey <ChevronRight className="ml-2 w-5 h-5" />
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
                Your trusted guide for end-to-end knee care. From decision to recovery, we are with you.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-foreground mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-brand-blue">Find Surgeons</a></li>
                <li><a href="#" className="hover:text-brand-blue">Physiotherapy</a></li>
                <li><a href="#" className="hover:text-brand-blue">Non-Surgical</a></li>
                <li><a href="#" className="hover:text-brand-blue">Success Stories</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-brand-blue">About Us</a></li>
                <li><a href="#" className="hover:text-brand-blue">Our Mission</a></li>
                <li><a href="#" className="hover:text-brand-blue">Contact</a></li>
                <li><a href="#" className="hover:text-brand-blue">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-foreground mb-4">Contact</h4>
              <p className="text-sm text-muted-foreground mb-2">support@healnixa.com</p>
              <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
            </div>
          </div>
          
          <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} HealNixa. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-brand-blue">Terms</a>
              <a href="#" className="hover:text-brand-blue">Privacy</a>
              <a href="#" className="hover:text-brand-blue">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
