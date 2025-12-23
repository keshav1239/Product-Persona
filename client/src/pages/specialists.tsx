import { useLocation } from "wouter";
import { motion } from "framer-motion";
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
  Stethoscope
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";

const fadeInUp = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

// Mock data for all specialists
const allSpecialists = {
  physio: [
    { id: 1, name: "Dr. Rahul Verma", spec: "Sports Injury Specialist", rating: 4.9, dist: "1.2 km", available: "Today", sessions: "In-person", price: "₹800/session", experience: "12 years" },
    { id: 2, name: "Priya Sharma", spec: "Post-Op Recovery Expert", rating: 4.7, dist: "3.5 km", available: "Tomorrow", sessions: "Online & In-person", price: "₹600/session", experience: "10 years" },
    { id: 3, name: "Arun Nair", spec: "ACL Rehabilitation Specialist", rating: 4.8, dist: "2.1 km", available: "Today", sessions: "In-person", price: "₹900/session", experience: "15 years" },
    { id: 4, name: "Dr. Meera Patel", spec: "Knee Mobility Expert", rating: 4.6, dist: "4.2 km", available: "Next week", sessions: "Online", price: "₹500/session", experience: "8 years" },
    { id: 5, name: "Vikram Singh", spec: "Sports & Ortho Physio", rating: 4.9, dist: "1.8 km", available: "Today", sessions: "In-person", price: "₹850/session", experience: "14 years" },
    { id: 6, name: "Dr. Anjali Gupta", spec: "Post-Surgery Rehab", rating: 4.7, dist: "2.9 km", available: "Tomorrow", sessions: "In-person & Online", price: "₹700/session", experience: "11 years" }
  ],
  diet: [
    { id: 1, name: "Nutritionist Isha Roy", spec: "Anti-Inflammatory Diet Specialist", rating: 4.9, dist: "2.5 km", available: "Today", sessions: "Online", price: "₹500/consultation", experience: "9 years" },
    { id: 2, name: "Dr. Rohit Agarwal", spec: "Sports Nutrition Expert", rating: 4.8, dist: "3.2 km", available: "Tomorrow", sessions: "Online & In-person", price: "₹700/consultation", experience: "13 years" },
    { id: 3, name: "Priya Singh", spec: "Joint Health Nutritionist", rating: 4.7, dist: "1.9 km", available: "Today", sessions: "In-person", price: "₹600/consultation", experience: "7 years" },
    { id: 4, name: "Dietitian Kavya Menon", spec: "Post-Op Diet Planning", rating: 4.9, dist: "2.3 km", available: "Next week", sessions: "Online", price: "₹550/consultation", experience: "10 years" },
    { id: 5, name: "Dr. Vikram Kulkarni", spec: "Personalized Nutrition", rating: 4.6, dist: "4.1 km", available: "Tomorrow", sessions: "Online", price: "₹650/consultation", experience: "12 years" }
  ],
  yoga: [
    { id: 1, name: "Sattva Yoga Studio", spec: "Therapeutic Knee Yoga", rating: 4.8, dist: "0.8 km", available: "Daily", sessions: "Home & Studio", price: "₹400/session", experience: "8 years" },
    { id: 2, name: "Yogini Deepa Sharma", spec: "Alignment & Mobility", rating: 4.7, dist: "2.2 km", available: "Today", sessions: "Online & In-person", price: "₹350/session", experience: "6 years" },
    { id: 3, name: "Yoga Lab Bangalore", spec: "Rehab Yoga Programs", rating: 4.9, dist: "3.5 km", available: "Daily", sessions: "Studio", price: "₹500/session", experience: "7 years" },
    { id: 4, name: "Wellness Center - Yoga", spec: "Gentle & Restorative", rating: 4.6, dist: "1.5 km", available: "Tomorrow", sessions: "In-person", price: "₹450/session", experience: "5 years" },
    { id: 5, name: "Pranava Yoga Classes", spec: "Therapeutic Stretching", rating: 4.8, dist: "2.8 km", available: "Today", sessions: "Online", price: "₹300/session", experience: "9 years" }
  ]
};

export default function SpecialistsPage() {
  const [, navigate] = useLocation();
  const { getCurrentMember } = useAuth();
  const [activeTab, setActiveTab] = useState<"physio" | "diet" | "yoga">("physio");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    rating: 4,
    distance: 10,
    available: "all",
    sessions: "all"
  });

  const currentMember = getCurrentMember();
  const specialists = allSpecialists[activeTab];

  const getIcon = (tab: string) => {
    switch (tab) {
      case "physio":
        return Dumbbell;
      case "diet":
        return Utensils;
      case "yoga":
        return Activity;
      default:
        return Stethoscope;
    }
  };

  const getColor = (tab: string) => {
    switch (tab) {
      case "physio":
        return "bg-emerald-50 text-emerald-600";
      case "diet":
        return "bg-orange-50 text-orange-600";
      case "yoga":
        return "bg-purple-50 text-purple-600";
      default:
        return "bg-blue-50 text-blue-600";
    }
  };

  const getTabTitle = (tab: string) => {
    switch (tab) {
      case "physio":
        return "Physiotherapists";
      case "diet":
        return "Dietitians & Nutritionists";
      case "yoga":
        return "Yoga & Wellness Experts";
      default:
        return "Specialists";
    }
  };

  const filteredSpecialists = specialists.filter(specialist => {
    const matchesRating = specialist.rating >= filters.rating;
    const matchesDistance = parseFloat(specialist.dist) <= filters.distance;
    const matchesAvailable = filters.available === "all" || specialist.available.toLowerCase().includes(filters.available);
    const matchesSessions = filters.sessions === "all" || specialist.sessions.toLowerCase().includes(filters.sessions);
    return matchesRating && matchesDistance && matchesAvailable && matchesSessions;
  });

  const TabIcon = getIcon(activeTab);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-border/40">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <button
            onClick={() => navigate("/home2")}
            className="flex items-center gap-2 text-brand-blue font-bold mb-4 hover:gap-3 transition-all"
          >
            <ChevronLeft className="w-5 h-5" /> Back to Dashboard
          </button>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Find Your Perfect {getTabTitle(activeTab)}
          </h1>
          <p className="text-muted-foreground">Browse all available specialists in your area</p>
        </div>
      </div>

      <main className="container mx-auto px-4 md:px-6 py-10">
        {/* Tab Selection */}
        <div className="mb-10 flex gap-3 flex-wrap">
          {[
            { id: "physio", label: "Physiotherapy", icon: Dumbbell },
            { id: "diet", label: "Dietitians", icon: Utensils },
            { id: "yoga", label: "Yoga & Wellness", icon: Activity }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "physio" | "diet" | "yoga")}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-brand-blue text-white shadow-lg shadow-brand-blue/20"
                  : "bg-white border border-border text-foreground hover:border-brand-blue"
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="mb-8 flex items-center justify-between">
          <div className="text-sm font-bold text-muted-foreground">
            Showing {filteredSpecialists.length} of {specialists.length} specialists
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-colors"
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-6 bg-white rounded-2xl border border-border space-y-6"
          >
            <div className="grid md:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-bold mb-2">Minimum Rating</label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max="5"
                    step="0.5"
                    value={filters.rating}
                    onChange={(e) => setFilters({...filters, rating: parseFloat(e.target.value)})}
                    className="flex-grow"
                  />
                  <span className="text-sm font-bold w-8">{filters.rating}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Distance (km)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max="20"
                    step="1"
                    value={filters.distance}
                    onChange={(e) => setFilters({...filters, distance: parseFloat(e.target.value)})}
                    className="flex-grow"
                  />
                  <span className="text-sm font-bold w-8">{filters.distance}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Availability</label>
                <select
                  value={filters.available}
                  onChange={(e) => setFilters({...filters, available: e.target.value})}
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm"
                >
                  <option value="all">Any Time</option>
                  <option value="today">Today</option>
                  <option value="tomorrow">Tomorrow</option>
                  <option value="this week">This Week</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Session Type</label>
                <select
                  value={filters.sessions}
                  onChange={(e) => setFilters({...filters, sessions: e.target.value})}
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm"
                >
                  <option value="all">All Types</option>
                  <option value="online">Online</option>
                  <option value="in-person">In-person</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}

        {/* Specialists Grid */}
        {filteredSpecialists.length > 0 ? (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredSpecialists.map(specialist => (
              <motion.div
                key={specialist.id}
                variants={fadeInUp}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-border/60 overflow-hidden group">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-xl ${getColor(activeTab)} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <TabIcon className="w-6 h-6" />
                    </div>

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

                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Experience</span>
                        <span className="text-sm font-medium">{specialist.experience}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Distance</span>
                        <span className="text-sm font-medium">{specialist.dist}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs font-medium text-muted-foreground">{specialist.available}</span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <Badge variant="outline" className="text-[10px] font-bold">
                        {specialist.sessions}
                      </Badge>
                      <div className="text-sm font-bold text-brand-blue">{specialist.price}</div>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1 bg-brand-blue hover:bg-brand-blue/90 text-white text-sm rounded-lg py-2">
                        View Details
                      </Button>
                      <Button variant="outline" className="flex-1 text-sm rounded-lg py-2">
                        Book Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No specialists match your filters.</p>
            <Button
              variant="outline"
              onClick={() => setFilters({ rating: 0, distance: 20, available: "all", sessions: "all" })}
              className="rounded-full"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
