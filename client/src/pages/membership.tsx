import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  Check,
  Gift,
  ShieldCheck,
  Zap,
  Star,
  Activity,
  Utensils,
  Dumbbell,
  Clock,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const plans = [
  {
    name: "Premium",
    id: "premium",
    price: "₹999/year",
    icon: ShieldCheck,
    color: "bg-blue-500",
    description: "Ideal for early-stage joint care and mobility support.",
    benefits: [
      "Flat 20% off on all Physiotherapists",
      "Flat 20% off on all Dietitians",
      "Flat 20% off on all Yoga Experts",
      "Priority Slot Booking",
      "Digital Care Planner"
    ]
  },
  {
    name: "Elite",
    id: "elite",
    price: "₹2,499/year",
    icon: Zap,
    color: "bg-orange-500",
    popular: true,
    description: "Comprehensive recovery support with expert consultations.",
    benefits: [
      "Everything in Premium",
      "1 Free Consultation with Dietitian",
      "1 Free Consultation with Physiotherapist",
      "1 Free Consultation with Yoga Expert",
      "Customized Rehab Exercise Plan",
      "Whatsapp Support with Care Lead"
    ]
  },
  {
    name: "Super Elite",
    id: "super-elite",
    price: "₹9,999/year",
    icon: Star,
    color: "bg-purple-600",
    description: "Complete 360° arthritis and post-surgery care package.",
    benefits: [
      "6 Month Personalized Diet Plan",
      "Unlimited Online Yoga Sessions",
      "6 Free In-person Physio Sessions",
      "Complete Arthritis Care Package",
      "25% Off on Equipment & Care Products",
      "Dedicated Personal Care Coordinator",
      "Home Visit for Assessment"
    ]
  }
];

export default function MembershipPage() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-white border-b border-border/40 sticky top-0 z-50">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 text-brand-blue font-bold mb-4 hover:gap-3 transition-all"
          >
            <ChevronLeft className="w-5 h-5" /> Back
          </button>
          <h1 className="text-3xl font-bold text-foreground">HealNixa Membership</h1>
          <p className="text-muted-foreground">Elevate your care with exclusive benefits and savings.</p>
        </div>
      </div>

      <main className="container mx-auto px-4 md:px-6 py-12">
        {/* Intro */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge className="bg-brand-blue/10 text-brand-blue hover:bg-brand-blue/10 border-none mb-4">MEMBER PRIVILEGES</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Choose the right plan for your recovery journey</h2>
          <p className="text-lg text-muted-foreground">
            Save more than ₹5000/month with our care memberships. Designed to support you through every stage of knee care.
          </p>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <motion.div
              key={plan.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <Card className={`h-full relative overflow-hidden transition-all duration-300 hover:shadow-2xl border-2 ${plan.popular ? 'border-brand-blue scale-105 z-10' : 'border-border/50'}`}>
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-brand-blue text-white text-[10px] font-bold px-4 py-1 rounded-bl-xl uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                <CardContent className="p-8">
                  <div className={`w-14 h-14 rounded-2xl ${plan.color} text-white flex items-center justify-center mb-6 shadow-lg`}>
                    <plan.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-3xl font-bold">{plan.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-8 min-h-[3rem]">
                    {plan.description}
                  </p>

                  <div className="space-y-4 mb-10">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">What's included:</p>
                    {plan.benefits.map((benefit, i) => (
                      <div key={i} className="flex gap-3 items-start">
                        <div className="mt-1 w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="text-sm font-medium leading-tight">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <Button className={`w-full rounded-full py-6 font-bold text-lg ${plan.popular ? 'bg-brand-blue hover:bg-brand-blue/90 text-white shadow-xl shadow-brand-blue/20' : 'bg-slate-900 hover:bg-slate-800 text-white'}`}>
                    Choose {plan.name}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Comparison Section */}
        <section className="mt-24">
          <div className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/5 to-transparent"></div>
            <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-8">Why join HealNixa Elite?</h2>
                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-brand-light" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">Priority Access</h4>
                      <p className="text-slate-400 text-sm">Skip the waiting list. Our members get priority booking with top-rated specialists and hospitals.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-6 h-6 text-brand-light" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">Verified Specialists</h4>
                      <p className="text-slate-400 text-sm">Access a curated network of knee specialists vetted for clinical excellence and patient outcomes.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <Gift className="w-6 h-6 text-brand-light" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">Care Savings</h4>
                      <p className="text-slate-400 text-sm">Our group bargaining power passes direct savings to you on consultations, rehab, and medical equipment.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
                <h3 className="text-xl font-bold mb-6">Estimated Member Savings</h3>
                <div className="space-y-4">
                  {[
                    { item: "6 Physio Sessions", price: "₹4,800", savings: "₹960" },
                    { item: "3 Diet Consultations", price: "₹2,100", savings: "₹420" },
                    { item: "Medical Equipment", price: "₹12,000", savings: "₹3,000" },
                    { item: "Care Coordinator", price: "₹5,000", savings: "FREE" },
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between items-center py-3 border-b border-white/5">
                      <span className="text-sm text-slate-400">{row.item}</span>
                      <div className="text-right">
                        <p className="text-xs line-through opacity-50">{row.price}</p>
                        <p className="text-sm font-bold text-emerald-400">Save {row.savings}</p>
                      </div>
                    </div>
                  ))}
                  <div className="pt-4 flex justify-between items-center text-lg font-bold">
                    <span>Total Monthly Value</span>
                    <span className="text-brand-light">₹4,380+</span>
                  </div>
                </div>
                <Button className="w-full mt-8 bg-white text-slate-900 hover:bg-slate-100 rounded-full font-bold">
                  Start Saving Now
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Preview */}
        <section className="mt-24 text-center">
          <h3 className="text-2xl font-bold mb-4">Have questions?</h3>
          <p className="text-muted-foreground mb-8">Our care experts are available 24/7 to help you choose the right plan.</p>
          <div className="flex justify-center gap-4">
            <Button variant="outline" className="rounded-full px-8">Chat with us</Button>
            <Button variant="outline" className="rounded-full px-8">View all FAQs</Button>
          </div>
        </section>
      </main>
    </div>
  );
}
