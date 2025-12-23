import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const assessments: Record<string, { title: string; desc: string; questions: string[] }> = {
  surgery: {
    title: "Knee Replacement Assessment",
    desc: "Let's understand your condition and surgical readiness.",
    questions: [
      "How long have you had knee pain?",
      "Has conservative treatment been tried?",
      "What's your activity level goal post-surgery?",
      "Any other medical conditions we should know?"
    ]
  },
  physio: {
    title: "Physiotherapy Assessment",
    desc: "Tell us about your mobility and recovery goals.",
    questions: [
      "What's your current pain level (1-10)?",
      "Have you done physiotherapy before?",
      "How many sessions per week can you commit?",
      "What's your primary mobility goal?"
    ]
  },
  diet: {
    title: "Dietary Needs Assessment",
    desc: "Help us create a nutrition plan for knee health.",
    questions: [
      "Do you have dietary restrictions?",
      "Current weight and height?",
      "Inflammation-related concerns?",
      "Food preferences or allergies?"
    ]
  },
  yoga: {
    title: "Yoga & Wellness Assessment",
    desc: "Let's find the perfect movement practice for you.",
    questions: [
      "Yoga experience level?",
      "Flexibility limitations?",
      "Preferred practice duration?",
      "Home or studio preference?"
    ]
  },
  alternatives: {
    title: "Alternative Care Assessment",
    desc: "Explore traditional healing for your knee.",
    questions: [
      "Interested in: Ayurveda, Homeopathy, or Naturopathy?",
      "Previous alternative medicine experience?",
      "Treatment timeline expectations?",
      "Budget considerations?"
    ]
  }
};

export default function Assessment() {
  const [, navigate] = useLocation();
  const { login } = useAuth();
  const [carePath, setCarePath] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showLogin, setShowLogin] = useState(false);
  const [loginData, setLoginData] = useState({ name: "", email: "", password: "" });

  const currentAssessment = carePath ? assessments[carePath] : null;
  const currentQuestion = currentAssessment?.questions[step];
  const isLastQuestion = step === (currentAssessment?.questions.length ?? 0) - 1;

  const handleSelectPath = (path: string) => {
    setCarePath(path);
    setStep(0);
    setAnswers({});
  };

  const handleAnswerChange = (value: string) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion || ""]: value
    }));
  };

  const handleNext = () => {
    if (isLastQuestion) {
      setShowLogin(true);
    } else {
      setStep(step + 1);
    }
  };

  const handleLogin = () => {
    if (loginData.name && loginData.email) {
      const newUser = {
        id: `user_${Date.now()}`,
        name: loginData.name,
        email: loginData.email,
        condition: carePath || "",
        assessment: answers
      };
      login(newUser);
      navigate("/home2");
    }
  };

  if (showLogin && currentAssessment) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-blue/10 via-background to-background flex items-center justify-center p-4">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="w-full max-w-md">
          <Card className="border-none shadow-2xl">
            <CardContent className="p-8">
              <h1 className="text-3xl font-bold mb-2 text-foreground">Almost there!</h1>
              <p className="text-muted-foreground mb-8">Create your account to access personalized recommendations.</p>

              <div className="space-y-4 mb-6">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={loginData.name}
                  onChange={(e) => setLoginData({...loginData, name: e.target.value})}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-brand-blue outline-none"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={loginData.email}
                  onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-brand-blue outline-none"
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-brand-blue outline-none"
                />
              </div>

              <Button onClick={handleLogin} className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white py-3 rounded-lg mb-4">
                Create Account & Continue
              </Button>
              <Button onClick={() => setShowLogin(false)} variant="ghost" className="w-full">
                Back to Assessment
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  if (!carePath) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-3xl mx-auto mb-12 text-center">
            <h1 className="text-4xl font-bold mb-4">Choose Your Care Path</h1>
            <p className="text-xl text-muted-foreground">Let's get to know your needs and find the best specialists for you.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { id: "surgery", title: "Knee Replacement", icon: "🏥" },
              { id: "physio", title: "Physiotherapy", icon: "💪" },
              { id: "diet", title: "Diet & Nutrition", icon: "🥗" },
              { id: "yoga", title: "Yoga & Wellness", icon: "🧘" },
              { id: "alternatives", title: "Alternative Care", icon: "🌿" }
            ].map(option => (
              <motion.div
                key={option.id}
                whileHover={{ y: -8 }}
                className="cursor-pointer"
                onClick={() => handleSelectPath(option.id)}
              >
                <Card className="h-full hover:shadow-xl transition-all border-2 border-border/50 hover:border-brand-blue">
                  <CardContent className="p-6 flex flex-col items-center text-center h-full justify-center">
                    <div className="text-4xl mb-4">{option.icon}</div>
                    <h3 className="text-lg font-bold text-foreground">{option.title}</h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-blue/10 via-background to-background">
      <div className="container mx-auto px-4 py-10">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <button
              onClick={() => setCarePath(null)}
              className="flex items-center gap-2 text-brand-blue font-bold mb-6 hover:gap-3 transition-all"
            >
              <ChevronLeft className="w-5 h-5" /> Change Path
            </button>
            <h1 className="text-4xl font-bold text-foreground mb-2">{currentAssessment?.title}</h1>
            <p className="text-lg text-muted-foreground">{currentAssessment?.desc}</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Question {step + 1} of {currentAssessment?.questions.length}
              </span>
              <span className="text-xs font-bold text-brand-blue">{Math.round(((step + 1) / (currentAssessment?.questions.length ?? 1)) * 100)}%</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((step + 1) / (currentAssessment?.questions.length ?? 1)) * 100}%` }}
                className="bg-brand-blue h-full"
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Question Card */}
          <Card className="border-none shadow-2xl mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">{currentQuestion}</h2>
              <textarea
                value={answers[currentQuestion || ""] || ""}
                onChange={(e) => handleAnswerChange(e.target.value)}
                placeholder="Share your thoughts here..."
                className="w-full px-4 py-4 border border-border rounded-lg focus:ring-2 focus:ring-brand-blue outline-none resize-none h-32 font-medium"
              />
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex gap-4">
            <Button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              variant="outline"
              className="flex-1 rounded-lg py-6"
            >
              <ChevronLeft className="w-4 h-4 mr-2" /> Back
            </Button>
            <Button
              onClick={handleNext}
              className="flex-1 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-lg py-6"
            >
              {isLastQuestion ? (
                <>
                  <Check className="w-4 h-4 mr-2" /> Complete Assessment
                </>
              ) : (
                <>
                  Next <ChevronRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
