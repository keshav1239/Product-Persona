import { useState } from "react";
import { useLocation, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  Dumbbell,
  Utensils,
  Activity,
  Star,
  MapPin,
  Clock,
  Filter,
  X,
  Stethoscope,
  ChevronRight,
  ArrowLeft,
  Info,
  Search,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/context/AuthContext";

const fadeInUp = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

// Mock data for all specialists and hospitals
const hospitalData = {
  allopathy: [
    { id: "a1", name: "Apollo Specialty Hospital", surgeon: "Dr. Vikram Sethi", exp: "22+ Yrs", rating: 4.9, tags: ["Zero Infection Rate", "Robotic Surgery"], price: "₹₹₹", distance: "2.4 km", infrastructure: "High", success: "98%" },
    { id: "a2", name: "Fortis Memorial Institute", surgeon: "Dr. Ananya Rao", exp: "18+ Yrs", rating: 4.8, tags: ["Fast Recovery", "Top Infrastructure"], price: "₹₹₹", distance: "3.1 km", infrastructure: "High", success: "97%" },
    { id: "a3", name: "Max Super Specialty", surgeon: "Dr. Rajesh Gupta", exp: "20+ Yrs", rating: 4.7, tags: ["Minimal Invasive", "High Volume"], price: "₹₹", distance: "4.5 km", infrastructure: "Medium", success: "96%" },
    { id: "a4", name: "Medanta - The Medicity", surgeon: "Dr. Naresh Trehan", exp: "35+ Yrs", rating: 4.9, tags: ["World Class", "Comprehensive"], price: "₹₹₹₹", distance: "5.2 km", infrastructure: "High", success: "99%" },
  ],
  homeopathy: [
    { id: "h1", name: "Hahnemann Homeo Care", surgeon: "Dr. Sameer Gupta", exp: "15+ Yrs", rating: 4.7, tags: ["Natural Recovery", "Chronic Pain"], price: "₹", distance: "1.2 km", infrastructure: "Low", success: "92%" },
    { id: "h2", name: "Bakson Homeopathy", surgeon: "Dr. Ritu Sharma", exp: "20+ Yrs", rating: 4.6, tags: ["Holistic", "Safe for Seniors"], price: "₹", distance: "2.8 km", infrastructure: "Low", success: "90%" },
  ],
  ayurvedic: [
    { id: "y1", name: "Kottakkal Arya Vaidya Sala", surgeon: "Dr. Madhavan Nair", exp: "25+ Yrs", rating: 4.9, tags: ["Authentic Panchakarma", "Joint Oils"], price: "₹₹", distance: "0.5 km", infrastructure: "Medium", success: "95%" },
    { id: "y2", name: "Patanjali Wellness Center", surgeon: "Dr. Acharya Dev", exp: "12+ Yrs", rating: 4.5, tags: ["Herbal Recovery", "Yoga Integrated"], price: "₹", distance: "3.2 km", infrastructure: "Medium", success: "91%" },
  ]
};

const allSpecialists = {
  physio: [
    { id: 1, name: "Dr. Rahul Verma", spec: "Sports Injury Specialist", rating: 4.9, dist: "1.2 km", available: "Today", sessions: "In-person", price: "₹800/session", experience: "12 years" },
    { id: 2, name: "Priya Sharma", spec: "Post-Op Recovery Expert", rating: 4.7, dist: "3.5 km", available: "Tomorrow", sessions: "Online & In-person", price: "₹600/session", experience: "10 years" },
    { id: 3, name: "Arun Nair", spec: "ACL Rehabilitation Specialist", rating: 4.8, dist: "2.1 km", available: "Today", sessions: "In-person", price: "₹900/session", experience: "15 years" },
  ],
  diet: [
    { id: 1, name: "Nutritionist Isha Roy", spec: "Anti-Inflammatory Diet Specialist", rating: 4.9, dist: "2.5 km", available: "Today", sessions: "Online", price: "₹500/consultation", experience: "9 years" },
    { id: 2, name: "Dr. Rohit Agarwal", spec: "Sports Nutrition Expert", rating: 4.8, dist: "3.2 km", available: "Tomorrow", sessions: "Online & In-person", price: "₹700/consultation", experience: "13 years" },
  ],
  yoga: [
    { id: 1, name: "Sattva Yoga Studio", spec: "Therapeutic Knee Yoga", rating: 4.8, dist: "0.8 km", available: "Daily", sessions: "Home & Studio", price: "₹400/session", experience: "8 years" },
    { id: 2, name: "Yogini Deepa Sharma", spec: "Alignment & Mobility", rating: 4.7, dist: "2.2 km", available: "Today", sessions: "Online & In-person", price: "₹350/session", experience: "6 years" },
  ]
};

export default function SpecialistsPage() {
  const [, navigate] = useLocation();
  const { getCurrentMember } = useAuth();
  const [activeView, setActiveView] = useState<"specialists" | "hospitals">("hospitals");
  const [activeTab, setActiveTab] = useState<"physio" | "diet" | "yoga">("physio");
  const [selectedPathy, setSelectedPathy] = useState<keyof typeof hospitalData>("allopathy");
  const [compareList, setCompareList] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showComparison, setShowComparison] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  
  const [filters, setFilters] = useState({
    rating: 4,
    distance: 10,
    available: "all",
    sessions: "all"
  });

  const currentMember = getCurrentMember();
  const specialists = allSpecialists[activeTab];
  const hospitals = hospitalData[selectedPathy];

  const handleToggleCompare = (id: string) => {
    if (compareList.includes(id)) {
      setCompareList(prev => prev.filter(i => i !== id));
    } else if (compareList.length < 3) {
      setCompareList(prev => [...prev, id]);
    }
  };

  const selectedForComparison = hospitals.filter(h => compareList.includes(h.id));

  const filteredHospitals = hospitals.filter(h => 
    h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.surgeon.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSpecialists = specialists.filter(specialist => {
    const matchesRating = specialist.rating >= filters.rating;
    const matchesDistance = parseFloat(specialist.dist) <= filters.distance;
    const matchesAvailable = filters.available === "all" || specialist.available.toLowerCase().includes(filters.available);
    const matchesSessions = filters.sessions === "all" || specialist.sessions.toLowerCase().includes(filters.sessions);
    return matchesRating && matchesDistance && matchesAvailable && matchesSessions;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate("/home2")}
            className="flex items-center gap-2 text-sm font-bold text-brand-blue"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
          
          {activeView === "hospitals" && (
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-brand-blue/5 text-brand-blue border-brand-blue/20">
                Comparing {compareList.length}/3
              </Badge>
              {compareList.length > 1 && (
                <Button 
                  size="sm" 
                  onClick={() => setShowComparison(true)}
                  className="bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full px-4"
                >
                  Compare Now
                </Button>
              )}
            </div>
          )}
        </div>
      </nav>

      <main className="container mx-auto px-4 md:px-6 py-8">
        {/* Main Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold mb-2">Explore Care Providers</h1>
            <p className="text-muted-foreground">Find and compare the best specialists for your knee recovery journey.</p>
          </div>
          
          <div className="flex bg-white p-1 rounded-full border border-border shadow-sm">
            <button
              onClick={() => setActiveView("hospitals")}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeView === "hospitals" ? "bg-brand-blue text-white shadow-md" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Hospitals & Specialists
            </button>
            <button
              onClick={() => setActiveView("specialists")}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeView === "specialists" ? "bg-brand-blue text-white shadow-md" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Supportive Care
            </button>
          </div>
        </div>

        {activeView === "hospitals" ? (
          <div className="space-y-8">
            <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-border shadow-sm w-fit">
              {(Object.keys(hospitalData) as Array<keyof typeof hospitalData>).map((mode) => (
                <button
                  key={mode}
                  onClick={() => {
                    setSelectedPathy(mode);
                    setCompareList([]);
                  }}
                  className={`px-6 py-2 rounded-xl text-sm font-bold transition-all capitalize ${
                    selectedPathy === mode 
                      ? "bg-slate-100 text-brand-blue" 
                      : "text-muted-foreground hover:text-foreground hover:bg-slate-50"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <div className="grid lg:grid-cols-4 gap-8">
              {/* Filters Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
                  <div className="flex items-center gap-2 mb-6">
                    <Filter className="w-4 h-4 text-brand-blue" />
                    <h3 className="font-bold">Hospital Filters</h3>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input 
                        type="text" 
                        placeholder="Search hospital..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-border rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-blue"
                      />
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Minimum Rating</h4>
                      <div className="space-y-2">
                        {[4.5, 4.0, 3.5].map(rating => (
                          <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                            <Checkbox id={`rating-${rating}`} />
                            <span className="text-sm flex items-center gap-1 group-hover:text-brand-blue transition-colors">
                              {rating}+ Stars <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Experience</h4>
                      <select className="w-full px-3 py-2 bg-slate-50 border border-border rounded-xl text-sm">
                        <option>Any Experience</option>
                        <option>10+ Years</option>
                        <option>20+ Years</option>
                        <option>30+ Years</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hospitals List */}
              <div className="lg:col-span-3">
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredHospitals.map((hospital) => (
                    <Card key={hospital.id} className="overflow-hidden border-border/60 hover:shadow-xl transition-all group">
                      <CardContent className="p-0">
                        <div className="h-40 bg-slate-100 relative">
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                          <div className="absolute top-4 right-4 flex items-center gap-2">
                            <button 
                              onClick={() => handleToggleCompare(hospital.id)}
                              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                                compareList.includes(hospital.id)
                                  ? "bg-brand-blue text-white border-brand-blue"
                                  : "bg-white/90 text-foreground border-transparent hover:bg-white shadow-sm"
                              }`}
                            >
                              {compareList.includes(hospital.id) ? "Selected" : "Add to Compare"}
                            </button>
                          </div>
                        </div>
                        <div className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-xl font-bold mb-1 group-hover:text-brand-blue transition-colors">{hospital.name}</h3>
                              <p className="text-sm font-semibold text-foreground">{hospital.surgeon} <span className="text-muted-foreground font-normal ml-2">({hospital.exp})</span></p>
                            </div>
                            <div className="flex items-center gap-1 bg-brand-green/10 text-brand-green px-2 py-1 rounded text-xs font-bold">
                              <Star className="w-3 h-3 fill-brand-green" /> {hospital.rating}
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-2 mb-6">
                            {hospital.tags.map((tag, i) => (
                              <span key={i} className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded text-muted-foreground">{tag}</span>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-border/40">
                            <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
                              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {hospital.distance}</span>
                              <span className="font-bold text-foreground">{hospital.price}</span>
                            </div>
                            <Button variant="ghost" className="text-brand-blue font-bold text-xs p-0 h-auto hover:bg-transparent group-hover:gap-2 transition-all">
                              VIEW PROFILE <ChevronRight className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex gap-3 flex-wrap">
              {[
                { id: "physio", label: "Physiotherapy", icon: Dumbbell },
                { id: "diet", label: "Dietitians", icon: Utensils },
                { id: "yoga", label: "Yoga & Wellness", icon: Activity }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as "physio" | "diet" | "yoga")}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all ${
                    activeTab === tab.id
                      ? "bg-brand-blue text-white shadow-lg shadow-brand-blue/20"
                      : "bg-white border border-border text-foreground hover:border-brand-blue"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSpecialists.map(specialist => (
                <Card key={specialist.id} className="h-full hover:shadow-xl transition-all duration-300 border-border/60 overflow-hidden group">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-brand-blue transition-colors">
                      {specialist.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">{specialist.spec}</p>

                    <div className="space-y-3 mb-4 pb-4 border-b border-border/40">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Rating</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                          <span className="text-sm font-bold">{specialist.rating}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Experience</span>
                        <span className="font-bold">{specialist.experience}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Distance</span>
                        <span className="font-bold">{specialist.dist}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center mb-6">
                      <Badge variant="secondary" className="text-[10px] uppercase font-bold">{specialist.sessions}</Badge>
                      <span className="text-brand-blue font-bold">{specialist.price}</span>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1 bg-brand-blue text-white rounded-lg">Details</Button>
                      <Button variant="outline" className="flex-1 rounded-lg">Book</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Comparison Modal */}
      <AnimatePresence>
        {showComparison && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-10 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white md:rounded-[2.5rem] w-full max-w-6xl overflow-hidden shadow-2xl h-full md:h-[90vh] flex flex-col"
            >
              <div className="p-6 md:p-8 border-b border-border flex justify-between items-center bg-slate-50">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold">Provider Comparison</h2>
                  <p className="text-xs md:text-sm text-muted-foreground">Detailed metrics for {selectedForComparison.length} specialists</p>
                </div>
                <Button onClick={() => setShowComparison(false)} variant="ghost" className="rounded-full h-10 w-10 md:h-12 md:w-12 p-0">
                  <X className="w-5 h-5 md:w-6 h-6" />
                </Button>
              </div>
              
              <div className="flex-grow overflow-auto p-4 md:p-8">
                {/* Desktop View */}
                <div className="hidden md:grid grid-cols-4 gap-6 min-w-[900px]">
                  <div className="space-y-10 pt-24">
                    <div className="h-10 flex items-center font-bold text-xs uppercase tracking-widest text-muted-foreground border-b border-border/40">SPECIALIST</div>
                    <div className="h-10 flex items-center font-bold text-xs uppercase tracking-widest text-muted-foreground border-b border-border/40">EXPERIENCE</div>
                    <div className="h-10 flex items-center font-bold text-xs uppercase tracking-widest text-muted-foreground border-b border-border/40">RATING</div>
                    <div className="h-10 flex items-center font-bold text-xs uppercase tracking-widest text-muted-foreground border-b border-border/40">SUCCESS RATE</div>
                    <div className="h-10 flex items-center font-bold text-xs uppercase tracking-widest text-muted-foreground border-b border-border/40">INFRASTRUCTURE</div>
                    <div className="h-10 flex items-center font-bold text-xs uppercase tracking-widest text-muted-foreground border-b border-border/40">COST INDICATOR</div>
                    <div className="h-24 flex items-center font-bold text-xs uppercase tracking-widest text-muted-foreground border-b border-border/40">CARE FOCUS</div>
                  </div>

                  {selectedForComparison.map(hospital => (
                    <div key={hospital.id} className="space-y-10 text-center bg-slate-50/50 rounded-3xl p-8 border border-border/60 shadow-sm">
                      <div className="h-10 flex flex-col items-center justify-center">
                        <p className="font-bold text-brand-blue leading-tight truncate w-full">{hospital.name}</p>
                        <p className="text-xs text-muted-foreground">{hospital.surgeon}</p>
                      </div>
                      <div className="h-10 flex items-center justify-center font-bold">{hospital.exp}</div>
                      <div className="h-10 flex items-center justify-center">
                        <div className="flex items-center gap-1 text-amber-600 font-bold">
                          <Star className="w-4 h-4 fill-amber-500 text-amber-500" /> {hospital.rating}
                        </div>
                      </div>
                      <div className="h-10 flex items-center justify-center font-bold text-emerald-600">{hospital.success}</div>
                      <div className="h-10 flex items-center justify-center font-bold text-slate-700">{hospital.infrastructure}</div>
                      <div className="h-10 flex items-center justify-center font-bold text-brand-blue text-lg">{hospital.price}</div>
                      <div className="h-24 flex flex-col items-center justify-center gap-2">
                        {hospital.tags.map((tag, i) => (
                          <span key={i} className="text-[10px] font-bold uppercase tracking-wider bg-white px-3 py-1.5 rounded-full border border-border/40 text-muted-foreground shadow-sm">{tag}</span>
                        ))}
                      </div>
                      <Button className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white rounded-xl py-6">Book Free Consultation</Button>
                    </div>
                  ))}

                  {Array.from({ length: 3 - selectedForComparison.length }).map((_, i) => (
                    <div key={`empty-${i}`} className="border-2 border-dashed border-border/40 rounded-3xl flex items-center justify-center p-8 bg-slate-50/20">
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-300">
                          <Plus className="w-6 h-6" />
                        </div>
                        <p className="text-sm font-bold text-slate-300 uppercase tracking-widest">Available Slot</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mobile View: Vertical Comparison Cards */}
                <div className="md:hidden space-y-6">
                  {selectedForComparison.map((hospital, index) => (
                    <Card key={hospital.id} className="border-border/60 overflow-hidden bg-slate-50/30">
                      <div className="bg-brand-blue/5 p-4 border-b border-border/40 flex justify-between items-center">
                        <h3 className="font-bold text-brand-blue">Option {index + 1}: {hospital.name}</h3>
                        <Badge className="bg-emerald-100 text-emerald-700 border-none">{hospital.success} Success</Badge>
                      </div>
                      <CardContent className="p-0">
                        <div className="divide-y divide-border/40">
                          <div className="p-4 grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Surgeon</p>
                              <p className="text-sm font-bold">{hospital.surgeon}</p>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Experience</p>
                              <p className="text-sm font-bold">{hospital.exp}</p>
                            </div>
                          </div>
                          
                          <div className="p-4 bg-white/50">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Key Metrics Comparison</p>
                            <div className="space-y-3">
                              <div className="flex justify-between items-center">
                                <span className="text-xs text-muted-foreground">Rating</span>
                                <div className="flex items-center gap-1 text-sm font-bold text-amber-600">
                                  <Star className="w-3 h-3 fill-amber-500" /> {hospital.rating}
                                </div>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-xs text-muted-foreground">Cost Indicator</span>
                                <span className="text-sm font-bold text-brand-blue">{hospital.price}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-xs text-muted-foreground">Infrastructure</span>
                                <span className="text-sm font-bold">{hospital.infrastructure}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-xs text-muted-foreground">Success Rate</span>
                                <span className="text-sm font-bold text-emerald-600">{hospital.success}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-xs text-muted-foreground">Post-Care Support</span>
                                <span className="text-sm font-bold">
                                  {hospital.id === "a1" || hospital.id === "y1" ? (
                                    <span className="text-emerald-600 flex items-center gap-1">Included <CheckCircle2 className="w-3 h-3" /></span>
                                  ) : (
                                    <span className="text-muted-foreground">Not included</span>
                                  )}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="p-4">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Care Focus</p>
                            <div className="flex flex-wrap gap-2">
                              {hospital.tags.map((tag, i) => (
                                <span key={i} className="text-[9px] font-bold uppercase tracking-wider bg-white px-2 py-1 rounded-full border border-border/40 text-muted-foreground shadow-sm">{tag}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-slate-100/50">
                          <Button className="w-full bg-brand-blue text-white rounded-xl py-5">Book Consultation</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {selectedForComparison.length < 2 && (
                    <div className="p-8 border-2 border-dashed border-border/40 rounded-2xl text-center">
                      <p className="text-sm text-muted-foreground">Select at least one more hospital to enable full comparison.</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
