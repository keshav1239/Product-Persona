import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, 
  MapPin, 
  Star, 
  ShieldCheck, 
  ChevronRight,
  Stethoscope,
  Dumbbell,
  Utensils,
  Leaf,
  Clock,
  Plus,
  LogOut,
  Users,
  ChevronDown,
  Info,
  CreditCard,
  Gift,
  CheckCircle2,
  ShoppingCart
} from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useAuth } from "@/context/AuthContext";
import heroBg from "@assets/generated_images/abstract_medical_background_texture.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } }
};

export default function Dashboard() {
  const [, navigate] = useLocation();
  const { account, logout, switchMember, getCurrentMember, updateMemberInsurance } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showInsuranceModal, setShowInsuranceModal] = useState(false);
  const [insuranceType, setInsuranceType] = useState<"govt" | "private" | null>(null);
  const [insuranceDetail, setInsuranceDetail] = useState("");
  const [pathyMode, setPathyMode] = useState<"allopathy" | "homeopathy" | "ayurvedic">("allopathy");
  const currentMember = getCurrentMember();

  const hospitalData = {
    allopathy: [
      { name: "Apollo Specialty Hospital", surgeon: "Dr. Vikram Sethi", exp: "22+ Yrs Exp", rating: 4.9, tags: ["Zero Infection Rate", "Robotic Surgery"] },
      { name: "Fortis Memorial Institute", surgeon: "Dr. Ananya Rao", exp: "18+ Yrs Exp", rating: 4.8, tags: ["Fast Recovery Protocol", "Top Infrastructure"] },
    ],
    homeopathy: [
      { name: "Hahnemann Homeo Care", surgeon: "Dr. Sameer Gupta", exp: "15+ Yrs Exp", rating: 4.7, tags: ["Natural Recovery", "Chronic Pain Specialist"] },
      { name: "Bakson Homeopathy", surgeon: "Dr. Ritu Sharma", exp: "20+ Yrs Exp", rating: 4.6, tags: ["Holistic Approach", "Safe for Seniors"] },
    ],
    ayurvedic: [
      { name: "Kottakkal Arya Vaidya Sala", surgeon: "Dr. Madhavan Nair", exp: "25+ Yrs Exp", rating: 4.9, tags: ["Authentic Panchakarma", "Joint Health Oils"] },
      { name: "Patanjali Wellness Center", surgeon: "Dr. Acharya Dev", exp: "12+ Yrs Exp", rating: 4.5, tags: ["Herbal Recovery", "Yoga Integrated"] },
    ]
  };

  useEffect(() => {
    if (currentMember && !currentMember.insurance) {
      const timer = setTimeout(() => setShowInsuranceModal(true), 1500);
      return () => clearTimeout(timer);
    }
  }, [currentMember?.id]);

  if (!account) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground mb-6">You need to be logged in to view your dashboard.</p>
          <Button onClick={() => navigate("/")} className="bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full px-8">
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const initials = currentMember?.name.split(" ").map(n => n[0]).join("").toUpperCase() || "U";
  const conditionDisplay = currentMember?.condition === "surgery" ? "Knee Replacement" : 
                          currentMember?.condition === "physio" ? "Physiotherapy Support" :
                          currentMember?.condition === "diet" ? "Dietary Support" :
                          currentMember?.condition === "yoga" ? "Yoga & Wellness" :
                          "Alternative Care";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleAddFamilyMember = () => {
    navigate("/assessment");
  };

  const handleSaveInsurance = () => {
    if (currentMember && insuranceType) {
      updateMemberInsurance(currentMember.id, { type: insuranceType, detail: insuranceDetail });
      setShowInsuranceModal(false);
    }
  };

  const handleSkipInsurance = () => {
    if (currentMember) {
      updateMemberInsurance(currentMember.id, { type: "govt", detail: "skipped" });
      setShowInsuranceModal(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-foreground font-sans">
      {/* Insurance Modal */}
      <AnimatePresence>
        {showInsuranceModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[2rem] w-full max-w-lg overflow-hidden shadow-2xl"
            >
              <div className="p-8">
                <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center mb-6">
                  <CreditCard className="w-6 h-6 text-brand-blue" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Insurance Details</h2>
                <p className="text-muted-foreground mb-8">Help us understand your coverage to provide better cost estimates.</p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex gap-4">
                    <button
                      onClick={() => setInsuranceType("govt")}
                      className={`flex-1 p-4 rounded-xl border-2 transition-all text-left ${insuranceType === 'govt' ? 'border-brand-blue bg-brand-blue/5' : 'border-border hover:border-brand-blue/50'}`}
                    >
                      <p className="font-bold">Government</p>
                      <p className="text-xs text-muted-foreground">e.g. CGHS, ECHS, AYUSHMAN</p>
                    </button>
                    <button
                      onClick={() => setInsuranceType("private")}
                      className={`flex-1 p-4 rounded-xl border-2 transition-all text-left ${insuranceType === 'private' ? 'border-brand-blue bg-brand-blue/5' : 'border-border hover:border-brand-blue/50'}`}
                    >
                      <p className="font-bold">Private</p>
                      <p className="text-xs text-muted-foreground">Corporate or Individual</p>
                    </button>
                  </div>
                  
                  {insuranceType && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                      <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Policy Number or Carrier Name</label>
                      <input
                        type="text"
                        value={insuranceDetail}
                        onChange={(e) => setInsuranceDetail(e.target.value)}
                        placeholder="Enter details..."
                        className="w-full px-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-brand-blue outline-none"
                      />
                    </motion.div>
                  )}
                </div>

                <div className="flex gap-3">
                  <Button onClick={handleSaveInsurance} disabled={!insuranceType} className="flex-1 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full py-6">
                    Save Details
                  </Button>
                  <Button onClick={handleSkipInsurance} variant="ghost" className="flex-1 rounded-full py-6">
                    Skip for now
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/">
              <a className="flex items-center gap-2 font-bold text-xl text-brand-blue tracking-tight">
                <Activity className="h-6 w-6 text-brand-blue" />
                HealNixa
              </a>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/"><a className="text-sm font-medium text-muted-foreground hover:text-brand-blue transition-colors">Home</a></Link>
              <a className="text-sm font-bold text-brand-blue transition-colors border-b-2 border-brand-blue pb-1">My Care Dashboard</a>
              <Link href="/products">
                <a className="text-sm font-medium text-muted-foreground hover:text-brand-blue transition-colors">Health Store</a>
              </Link>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Membership Badge (Desktop) */}
            <Link href="/membership">
              <a className="hidden lg:flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full hover:bg-amber-100 transition-colors">
                <Gift className="w-4 h-4 text-amber-600" />
                <span className="text-xs font-bold text-amber-800">Elite Member: View Benefits</span>
              </a>
            </Link>

            {/* Family Member Switcher */}
            <div className="hidden sm:block relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-colors"
              >
                <Users className="w-4 h-4" />
                <span className="text-sm font-medium">{currentMember?.name}</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-full right-0 mt-2 w-48 bg-white border border-border rounded-lg shadow-lg z-50"
                >
                  <div className="p-2 space-y-1 max-h-64 overflow-y-auto">
                    {account.members.map(member => (
                      <button
                        key={member.id}
                        onClick={() => {
                          switchMember(member.id);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded transition-colors ${
                          account.currentMemberId === member.id
                            ? "bg-brand-blue text-white font-bold"
                            : "hover:bg-secondary"
                        }`}
                      >
                        <div className="text-sm font-medium">{member.name}</div>
                        {member.relationship && (
                          <div className="text-xs opacity-75">{member.relationship}</div>
                        )}
                      </button>
                    ))}
                    <div className="border-t border-border pt-1 mt-1">
                      <button
                        onClick={() => {
                          handleAddFamilyMember();
                          setIsDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded hover:bg-secondary flex items-center gap-2 text-brand-blue font-medium text-sm"
                      >
                        <Plus className="w-4 h-4" />
                        Add Family Member
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="w-10 h-10 rounded-full bg-brand-blue text-white flex items-center justify-center font-bold shadow-sm">
              {initials}
            </div>
            <Button onClick={handleLogout} variant="ghost" size="sm" className="text-muted-foreground hover:text-brand-blue">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 md:px-6 py-10">
        {/* Membership Banner (Mobile/Tablet) */}
        <Link href="/membership">
          <motion.a
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden mb-8 p-4 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Gift className="w-5 h-5 text-amber-600" />
              <div>
                <p className="text-sm font-bold text-amber-900">Elite Member Discounts</p>
                <p className="text-xs text-amber-700">Explore your Premium & Super Elite benefits</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-amber-600" />
          </motion.a>
        </Link>

        {/* Welcome & Profile Summary */}
        <section className="mb-12">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-border/60 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-light to-transparent -z-0"></div>
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                  <div className="flex gap-2 mb-4">
                    <Badge className="bg-brand-blue/10 text-brand-blue hover:bg-brand-blue/10 border-none">Assessment Complete</Badge>
                    {currentMember?.insurance && currentMember.insurance.detail !== 'skipped' && (
                      <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none">Insurance Added</Badge>
                    )}
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">{currentMember?.name}'s Care Plan</h1>
                  <p className="text-muted-foreground max-w-xl leading-relaxed">
                    Based on your assessment for <span className="text-foreground font-semibold">{conditionDisplay}</span>, we've shortlisted the best medical and supportive care paths for you.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button className="bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full px-6">Update Profile</Button>
                  <Button onClick={() => setShowInsuranceModal(true)} variant="outline" className="rounded-full px-6">
                    {currentMember?.insurance?.detail === 'skipped' || !currentMember?.insurance ? "Add Insurance" : "Update Insurance"}
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Shortlisted Hospitals */}
            <section>
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <Stethoscope className="text-brand-blue w-6 h-6" />
                  Shortlisted Hospitals & Specialists
                </h2>
                
                <div className="flex items-center gap-4">
                  <Link href="/specialists">
                    <a className="text-sm font-bold text-brand-blue hover:underline">View All & Compare</a>
                  </Link>
                  <div className="flex items-center bg-slate-100 p-1 rounded-full border border-border">
                    {(["allopathy", "homeopathy", "ayurvedic"] as const).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setPathyMode(mode)}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all capitalize ${
                          pathyMode === mode 
                            ? "bg-white text-brand-blue shadow-sm" 
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <motion.div 
                key={pathyMode}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                {hospitalData[pathyMode].map((hospital, i) => (
                  <motion.div key={`${pathyMode}-${i}`} variants={fadeInUp}>
                    <Card className="hover:shadow-lg transition-all duration-300 border-border/50 overflow-hidden group">
                      <CardContent className="p-0">
                        <div className="flex flex-col md:flex-row">
                          <div className="md:w-48 bg-slate-100 relative h-32 md:h-auto">
                            <img src={heroBg} className="w-full h-full object-cover opacity-60" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <ShieldCheck className="w-10 h-10 text-brand-blue/20" />
                            </div>
                          </div>
                          <div className="p-6 flex-grow flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold group-hover:text-brand-blue transition-colors">{hospital.name}</h3>
                                <div className="flex items-center gap-1 bg-brand-green/10 text-brand-green px-2 py-1 rounded text-xs font-bold">
                                  <Star className="w-3 h-3 fill-brand-green" /> {hospital.rating}
                                </div>
                              </div>
                              <p className="text-sm font-semibold text-foreground mb-1">{hospital.surgeon} <span className="text-muted-foreground font-normal ml-2">({hospital.exp})</span></p>
                              <div className="flex flex-wrap gap-2 mt-3">
                                {hospital.tags.map((tag, j) => (
                                  <span key={j} className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded text-muted-foreground">{tag}</span>
                                ))}
                              </div>
                            </div>
                            <div className="mt-6 flex items-center justify-between pt-4 border-t border-border/40">
                              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> 2.4 km away</span>
                                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Consultation Tomorrow</span>
                              </div>
                              <Button variant="ghost" className="text-brand-blue font-bold text-xs p-0 h-auto hover:bg-transparent hover:gap-2 transition-all">
                                DETAILS <ChevronRight className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </section>

            {/* Support Care Tabs */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Expert Supportive Care</h2>
                <Link href="/specialists">
                  <a className="text-sm font-bold text-brand-blue hover:underline">View All Specialists</a>
                </Link>
              </div>
              <Tabs defaultValue="physio" className="w-full">
                <TabsList className="bg-white border border-border mb-8 p-1 rounded-full h-12 flex justify-start sm:justify-center overflow-x-auto overflow-y-hidden no-scrollbar">
                  <TabsTrigger value="physio" className="rounded-full data-[state=active]:bg-brand-blue data-[state=active]:text-white px-6">Physiotherapy</TabsTrigger>
                  <TabsTrigger value="diet" className="rounded-full data-[state=active]:bg-brand-blue data-[state=active]:text-white px-6">Dietitians</TabsTrigger>
                  <TabsTrigger value="yoga" className="rounded-full data-[state=active]:bg-brand-blue data-[state=active]:text-white px-6">Yoga & Rehab</TabsTrigger>
                </TabsList>
                
                <TabsContent value="physio" className="mt-0">
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    {[
                      { name: "Dr. Rahul Verma", spec: "Sports Injury Specialist", rating: 4.9, dist: "1.2 km" },
                      { name: "Priya Sharma", spec: "Post-Op Recovery Expert", rating: 4.7, dist: "3.5 km" }
                    ].map((item, i) => (
                      <Card key={i} className="border-border/60 hover:border-brand-blue/30 transition-all cursor-pointer">
                        <CardContent className="p-5 flex gap-4">
                          <div className="w-14 h-14 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                            <Dumbbell className="w-6 h-6" />
                          </div>
                          <div className="flex-grow">
                            <div className="flex justify-between items-start">
                              <h4 className="font-bold">{item.name}</h4>
                              <span className="flex items-center gap-0.5 text-xs font-bold text-amber-600"><Star className="w-3 h-3 fill-amber-600" /> {item.rating}</span>
                            </div>
                            <p className="text-xs text-muted-foreground mb-2">{item.spec}</p>
                            <div className="flex items-center gap-3 text-[10px] text-muted-foreground uppercase font-bold tracking-widest">
                              <span>{item.dist} away</span>
                              <span className="text-brand-blue">View Schedule</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <Link href="/specialists">
                    <a className="text-sm font-bold text-brand-blue hover:underline inline-block">View more physiotherapists →</a>
                  </Link>
                </TabsContent>

                <TabsContent value="diet" className="mt-0">
                  <Card className="border-dashed border-2 border-border/60 bg-slate-50 mb-4">
                    <CardContent className="py-12 flex flex-col items-center text-center">
                      <div className="relative">
                        <Utensils className="w-10 h-10 text-muted-foreground/40 mb-4" />
                        <div className="absolute -top-2 -right-2 bg-amber-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full">20% OFF</div>
                      </div>
                      <p className="text-muted-foreground mb-4 font-medium">Dietitians on HealNixa are available at 20% discount for Elite members.</p>
                      <Link href="/specialists">
                        <a>
                          <Button variant="outline" size="sm" className="rounded-full px-8">View Discounted Dietitians</Button>
                        </a>
                      </Link>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="yoga" className="mt-0">
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    {[
                      { name: "Sattva Yoga Studio", spec: "Therapeutic Knee Yoga", rating: 4.8, dist: "0.8 km" },
                    ].map((item, i) => (
                      <Card key={i} className="border-border/60 hover:border-brand-blue/30 transition-all cursor-pointer">
                        <CardContent className="p-5 flex gap-4">
                          <div className="w-14 h-14 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                            <Activity className="w-6 h-6" />
                          </div>
                          <div className="flex-grow">
                            <div className="flex justify-between items-start">
                              <h4 className="font-bold">{item.name}</h4>
                              <div className="flex items-center gap-2">
                                <Badge className="bg-amber-100 text-amber-700 text-[8px] hover:bg-amber-100 border-none">MEMBER PRICE</Badge>
                                <span className="flex items-center gap-0.5 text-xs font-bold text-amber-600"><Star className="w-3 h-3 fill-amber-600" /> {item.rating}</span>
                              </div>
                            </div>
                            <p className="text-xs text-muted-foreground mb-2">{item.spec}</p>
                            <p className="text-[10px] font-bold text-brand-blue uppercase tracking-widest">Home sessions available</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <Link href="/specialists">
                    <a className="text-sm font-bold text-brand-blue hover:underline inline-block">View more yoga experts →</a>
                  </Link>
                </TabsContent>
              </Tabs>
            </section>
          </div>

          {/* Sidebar / Secondary Info */}
          <div className="space-y-10">
            {/* Membership Card */}
            <section className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-[2rem] p-8 text-white shadow-xl shadow-orange-200">
              <div className="flex items-center gap-3 mb-6">
                <Gift className="w-8 h-8 text-white" />
                <div>
                  <h3 className="text-xl font-bold">HealNixa Elite</h3>
                  <p className="text-xs text-orange-100">Active Membership</p>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-orange-200 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium leading-tight">20% Discount + 1 Free Expert Session</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-orange-200 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium leading-tight">Priority Slot Booking</span>
                </li>
              </ul>
              <Link href="/membership">
                <Button className="w-full bg-white/20 hover:bg-white/30 text-white border-none rounded-full py-6 font-bold">
                  View All Plans
                </Button>
              </Link>
            </section>

            {/* Non-Surgical Alternatives Sidebar */}
            <section className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden">
               <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl"></div>
               <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                 <Leaf className="text-emerald-400 w-5 h-5" />
                 Explore Alternatives
               </h3>
               <div className="space-y-4">
                 {[
                   { title: "Ayurvedic Treatment", desc: "Joint pain management oils & therapies." },
                   { title: "Homeopathy Consultation", desc: "Consult specialists for conservative path." },
                   { title: "Hydrotherapy", desc: "Zero-impact aquatic exercises." }
                 ].map((alt, i) => (
                   <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
                     <div className="flex justify-between items-center mb-1">
                       <h4 className="font-bold text-sm text-emerald-400">{alt.title}</h4>
                       <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" />
                     </div>
                     <p className="text-xs text-slate-400">{alt.desc}</p>
                   </div>
                 ))}
               </div>
               <Button variant="link" className="text-white/60 text-xs p-0 mt-6 hover:text-white">View all conservative options</Button>
            </section>

            {/* Quick Actions / Checklist */}
            <section className="bg-white rounded-[2rem] p-8 border border-border shadow-sm">
              <h3 className="font-bold mb-6">Upcoming Milestones</h3>
              <div className="space-y-6">
                {[
                  { label: "Book Surgeon Consultation", done: false, date: "Due by Friday" },
                  { label: "Start Pre-hab Physio", done: false, date: "Next week" },
                  { label: "Diet Plan Review", done: true, date: "Completed" }
                ].map((task, i) => (
                  <div key={i} className="flex gap-4">
                    <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 ${task.done ? 'bg-brand-green border-brand-green' : 'border-border'}`}>
                      {task.done && <ShieldCheck className="w-3 h-3 text-white" />}
                    </div>
                    <div>
                      <p className={`text-sm font-bold ${task.done ? 'line-through text-muted-foreground' : 'text-foreground'}`}>{task.label}</p>
                      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mt-1">{task.date}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button onClick={handleAddFamilyMember} className="w-full mt-8 bg-brand-blue/10 text-brand-blue hover:bg-brand-blue/20 border-none rounded-full">
                Add Family Member <Plus className="ml-2 w-4 h-4" />
              </Button>
            </section>

            {/* Health Store Sidebar */}
            <section className="bg-white rounded-[2rem] p-8 border border-border shadow-sm overflow-hidden relative group cursor-pointer" onClick={() => navigate("/products")}>
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500"></div>
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-brand-blue" />
                Health Store
              </h3>
              <p className="text-xs text-muted-foreground mb-6 leading-relaxed">Shop orthopedic supports, supplements & mobility aids with member discounts.</p>
              <div className="flex items-center gap-2 text-[10px] font-bold text-brand-blue uppercase tracking-widest">
                Browse Products <ChevronRight className="w-3 h-3" />
              </div>
            </section>

            <div className="p-6 bg-brand-blue/5 rounded-[2rem] border border-brand-blue/10 text-center">
              <p className="text-sm font-bold text-brand-blue mb-2">Need Help Deciding?</p>
              <p className="text-xs text-muted-foreground mb-4">Our care coordinators are available to walk you through your dashboard.</p>
              <Button size="sm" className="rounded-full bg-brand-blue text-white px-6">Chat with Expert</Button>
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER - Minimal */}
      <footer className="bg-white border-t border-border mt-20 py-10">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs text-muted-foreground mb-2">&copy; {new Date().getFullYear()} HealNixa | Secure Care Dashboard</p>
          <div className="flex justify-center gap-6 text-[10px] uppercase tracking-widest font-bold text-muted-foreground">
            <a href="#" className="hover:text-brand-blue">Support</a>
            <a href="#" className="hover:text-brand-blue">Privacy</a>
            <button onClick={handleLogout} className="hover:text-brand-blue">Logout</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
