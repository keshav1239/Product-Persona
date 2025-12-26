import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ShoppingCart,
  Star,
  ShieldCheck,
  Package,
  Truck,
  RotateCcw,
  Search,
  ArrowRight,
  Filter
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const products = [
  {
    id: 1,
    name: "Orthopedic Knee Support",
    category: "Supports",
    price: "₹1,299",
    memberPrice: "₹974",
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    tags: ["Best Seller", "Elite Choice"]
  },
  {
    id: 2,
    name: "Compression Knee Sleeve",
    category: "Supports",
    price: "₹850",
    memberPrice: "₹637",
    rating: 4.7,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1598136490941-30d885318abd?w=400&h=400&fit=crop",
    tags: ["Recovery"]
  },
  {
    id: 3,
    name: "Glucosamine Chondroitin",
    category: "Supplements",
    price: "₹1,450",
    memberPrice: "₹1,087",
    rating: 4.9,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400&h=400&fit=crop",
    tags: ["Joint Health"]
  },
  {
    id: 4,
    name: "Ice & Heat Therapy Wrap",
    category: "Care",
    price: "₹1,100",
    memberPrice: "₹825",
    rating: 4.6,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400&h=400&fit=crop",
    tags: ["Pain Relief"]
  },
  {
    id: 5,
    name: "Anti-Inflammatory Turmeric",
    category: "Supplements",
    price: "₹650",
    memberPrice: "₹487",
    rating: 4.8,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d0c9cb5?w=400&h=400&fit=crop",
    tags: ["Natural"]
  },
  {
    id: 6,
    name: "Walkers with Seat",
    category: "Mobility",
    price: "₹4,500",
    memberPrice: "₹3,375",
    rating: 4.7,
    reviews: 45,
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=400&fit=crop",
    tags: ["Super Elite - 25% Off"]
  }
];

export default function ProductsPage() {
  const [, navigate] = useLocation();
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Supports", "Supplements", "Mobility", "Care"];
  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <header className="bg-white border-b border-border/40 sticky top-0 z-50">
        <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => window.history.back()} className="p-2 hover:bg-slate-100 rounded-full">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold">Health Store</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input 
                placeholder="Search products..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-brand-blue outline-none"
              />
            </div>
            <button className="relative p-2 hover:bg-slate-100 rounded-full transition-colors">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-4 h-4 bg-brand-blue text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">0</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-6 py-10">
        {/* Banner */}
        <div className="mb-12 bg-gradient-to-br from-brand-blue to-blue-700 rounded-[2.5rem] p-8 md:p-12 text-white overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
          <div className="relative z-10 max-w-xl">
            <Badge className="bg-white/20 text-white border-none mb-4">MEMBER SPECIAL</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Up to 25% Off for Super Elite Members</h2>
            <p className="text-blue-100 mb-8 text-lg">Exclusive pricing on all knee care equipment and supplements for our premium members.</p>
            <Link href="/membership">
              <Button className="bg-white text-brand-blue hover:bg-blue-50 rounded-full px-8 py-6 font-bold text-lg">Upgrade Now</Button>
            </Link>
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-3 mb-10 overflow-x-auto no-scrollbar pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full font-bold transition-all whitespace-nowrap ${
                activeCategory === cat 
                  ? "bg-brand-blue text-white shadow-lg shadow-brand-blue/20" 
                  : "bg-white border border-border text-foreground hover:border-brand-blue"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="h-full group overflow-hidden border-border/60 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-0">
                  <div className="relative aspect-square bg-slate-100">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {product.tags.map(tag => (
                        <Badge key={tag} className="bg-white/90 text-brand-blue backdrop-blur shadow-sm border-none text-[10px] font-bold">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{product.category}</p>
                      <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                        <Star className="w-4 h-4 fill-amber-500" /> {product.rating}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-4 group-hover:text-brand-blue transition-colors leading-tight">{product.name}</h3>
                    <div className="flex items-end justify-between mb-6">
                      <div>
                        <p className="text-xs text-muted-foreground line-through">{product.price}</p>
                        <p className="text-2xl font-bold text-foreground">{product.memberPrice} <span className="text-xs font-bold text-emerald-600 uppercase">Member Price</span></p>
                      </div>
                      <button className="w-12 h-12 rounded-full bg-brand-blue text-white flex items-center justify-center hover:bg-blue-600 transition-colors shadow-lg shadow-brand-blue/20">
                        <Plus className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-t border-border/40">
          <div className="text-center">
            <Truck className="w-8 h-8 text-brand-blue mx-auto mb-4" />
            <h4 className="font-bold mb-1">Free Delivery</h4>
            <p className="text-xs text-muted-foreground">On all member orders</p>
          </div>
          <div className="text-center">
            <ShieldCheck className="w-8 h-8 text-brand-blue mx-auto mb-4" />
            <h4 className="font-bold mb-1">Quality Assured</h4>
            <p className="text-xs text-muted-foreground">Certified medical products</p>
          </div>
          <div className="text-center">
            <RotateCcw className="w-8 h-8 text-brand-blue mx-auto mb-4" />
            <h4 className="font-bold mb-1">Easy Returns</h4>
            <p className="text-xs text-muted-foreground">30-day return policy</p>
          </div>
          <div className="text-center">
            <Package className="w-8 h-8 text-brand-blue mx-auto mb-4" />
            <h4 className="font-bold mb-1">Secure Packing</h4>
            <p className="text-xs text-muted-foreground">Hygienic & safe shipping</p>
          </div>
        </div>
      </main>
    </div>
  );
}

function Plus(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
