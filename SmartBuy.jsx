import { useState, useEffect, useRef } from "react";
import {
  ShoppingCart, Star, ChevronLeft, ChevronRight, Menu, X,
  Zap, Shield, Headphones, Award, Send, ArrowRight, Heart,
  Search, Truck, Instagram, Twitter, Facebook, Youtube
} from "lucide-react";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const PRODUCTS = [
  { id: 1, name: "Quantum Pro X1", sub: "Next-Gen Smartphone", price: 2499, orig: 2999, rating: 4.9, reviews: 2847, badge: "HOT", icon: "📱", c1: "#00BFFF", c2: "#0060CC" },
  { id: 2, name: "NexGen Vision AR", sub: "Augmented Reality Headset", price: 899, orig: 1299, rating: 4.8, reviews: 1923, badge: "SALE", icon: "🥽", c1: "#8A2BE2", c2: "#FF00FF" },
  { id: 3, name: "Apex Sound Pro", sub: "Noise Cancelling Headphones", price: 349, orig: 499, rating: 4.7, reviews: 3421, badge: "NEW", icon: "🎧", c1: "#00BFFF", c2: "#00FFD5" },
  { id: 4, name: "Cyber Watch Ultra", sub: "Smart Watch Series X", price: 599, orig: 799, rating: 4.9, reviews: 5102, badge: "HOT", icon: "⌚", c1: "#8A2BE2", c2: "#4B0082" },
  { id: 5, name: "HyperDrive SSD 2TB", sub: "Ultra-Fast Storage", price: 199, orig: 299, rating: 4.8, reviews: 7823, badge: "DEAL", icon: "💾", c1: "#0040FF", c2: "#00BFFF" },
  { id: 6, name: "Plasma Gamepad Pro", sub: "Pro Gaming Controller", price: 149, orig: 219, rating: 4.6, reviews: 4201, badge: "NEW", icon: "🎮", c1: "#FF4500", c2: "#FF8C00" },
];

const CATEGORIES = [
  { name: "Electronics", icon: "⚡", count: "2.4K+ items", color: "#00BFFF" },
  { name: "Gaming", icon: "🎮", count: "1.8K+ items", color: "#FF4500" },
  { name: "Fashion", icon: "👗", count: "5.2K+ items", color: "#FF69B4" },
  { name: "Home & Living", icon: "🏠", count: "3.1K+ items", color: "#00FF7F" },
  { name: "Smart Gadgets", icon: "🤖", count: "892+ items", color: "#8A2BE2" },
];

const TESTIMONIALS = [
  { name: "Aria Chen", role: "Tech Enthusiast", avatar: "👩‍💻", text: "SmartBuy completely transformed my shopping experience. The product quality is unmatched and delivery was lightning fast — nothing else comes close!", rating: 5 },
  { name: "Marcus V.", role: "Pro Gamer", avatar: "🧑‍🎮", text: "I've tried every major platform but SmartBuy's premium selection is on another level. The entire experience feels like the future of ecommerce.", rating: 5 },
  { name: "Luna Park", role: "Creative Director", avatar: "👩‍🎨", text: "The aesthetics of SmartBuy perfectly match the quality of their products. A luxury experience from browsing to unboxing — genuinely impressive.", rating: 5 },
  { name: "Kai Storm", role: "Entrepreneur", avatar: "🧑‍💼", text: "Fast shipping, authentic products, incredible customer service. SmartBuy redefines what premium online shopping should feel like.", rating: 5 },
];

const FEATURES = [
  { icon: <Truck size={30} />, title: "Fast Delivery", desc: "Same-day delivery on 10,000+ products. Real-time tracking with precision accuracy.", color: "#00BFFF" },
  { icon: <Shield size={30} />, title: "Secure Payments", desc: "256-bit SSL encryption across every transaction. Your data stays yours.", color: "#8A2BE2" },
  { icon: <Headphones size={30} />, title: "24/7 Support", desc: "Our elite support team is always on standby. Instant help, any time.", color: "#00BFFF" },
  { icon: <Award size={30} />, title: "Premium Quality", desc: "Every product is certified and quality-verified before it reaches your door.", color: "#8A2BE2" },
];

const BADGE_COLORS = { HOT: "#FF4500", SALE: "#00BFFF", NEW: "#8A2BE2", DEAL: "#FFD700" };

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────

const G = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Jost:wght@300;400;500;600;700;800;900&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  @keyframes float { 0%,100%{transform:translateY(0) rotate(0deg)} 33%{transform:translateY(-22px) rotate(4deg)} 66%{transform:translateY(-10px) rotate(-3deg)} }
  @keyframes glow-pulse { 0%,100%{box-shadow:0 0 20px rgba(0,191,255,0.3),0 0 40px rgba(0,191,255,0.1)} 50%{box-shadow:0 0 40px rgba(0,191,255,0.6),0 0 80px rgba(0,191,255,0.2),0 0 120px rgba(138,43,226,0.15)} }
  @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
  @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes fade-up { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
  @keyframes scale-in { from{opacity:0;transform:scale(0.88)} to{opacity:1;transform:scale(1)} }
  @keyframes pulse-ring { 0%{transform:scale(0.8);opacity:1} 100%{transform:scale(2.4);opacity:0} }
  @keyframes gradient-bg { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
  @keyframes twinkle { 0%,100%{opacity:0.5;transform:scale(1)} 50%{opacity:1;transform:scale(1.4)} }
  @keyframes notif-in { from{transform:translateX(140%);opacity:0} to{transform:translateX(0);opacity:1} }
  @keyframes ticker { from{transform:translateX(0)} to{transform:translateX(-50%)} }
  @keyframes orb-drift { 0%,100%{transform:translate(0,0)} 33%{transform:translate(30px,-20px)} 66%{transform:translate(-20px,15px)} }

  .nav-lnk { color:rgba(255,255,255,0.65); text-decoration:none; font-size:14px; font-weight:500; letter-spacing:0.5px; transition:color 0.3s; cursor:none; }
  .nav-lnk:hover { color:#00BFFF; }
  .cat-card { transition:all 0.4s cubic-bezier(0.175,0.885,0.32,1.275); cursor:none; }
  .cat-card:hover { transform:translateY(-10px) scale(1.06) !important; }
  .feat-card { transition:all 0.4s ease; }
  .feat-card:hover { transform:translateY(-12px) !important; }
  .prod-card { perspective:1200px; }
  .prod-inner { transition:all 0.45s cubic-bezier(0.175,0.885,0.32,1.275); }
  .prod-card:hover .prod-inner { transform:rotateY(6deg) rotateX(-5deg) scale(1.04) !important; }
  .btn-rip { position:relative; overflow:hidden; }
  .btn-rip::after { content:''; position:absolute; inset:0; background:radial-gradient(circle, rgba(255,255,255,0.25) 0%, transparent 65%); transform:scale(0); transition:transform 0.5s ease; border-radius:inherit; }
  .btn-rip:active::after { transform:scale(3); }
  .soc-icon { transition:all 0.3s; }
  .soc-icon:hover { border-color:#00BFFF !important; color:#00BFFF !important; box-shadow:0 0 15px rgba(0,191,255,0.3) !important; transform:translateY(-3px); }
  .foot-link { color:rgba(255,255,255,0.4); text-decoration:none; font-size:14px; transition:color 0.3s; cursor:none; }
  .foot-link:hover { color:#00BFFF; }
  .deal-row { transition:all 0.3s; }
  .deal-row:hover { background:rgba(0,191,255,0.06) !important; border-color:rgba(0,191,255,0.3) !important; }

  @media (max-width:768px) {
    .hide-mob { display:none !important; }
    .show-mob { display:flex !important; }
    .hero-h1 { font-size:clamp(44px,12vw,80px) !important; }
  }
  ::-webkit-scrollbar { width:5px; }
  ::-webkit-scrollbar-track { background:#0A0A0A; }
  ::-webkit-scrollbar-thumb { background:linear-gradient(#00BFFF,#8A2BE2); border-radius:3px; }
`;

// ─── PARTICLE CANVAS ──────────────────────────────────────────────────────────

function ParticleCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let particles = [], animId;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    const init = () => {
      particles = Array.from({ length: 75 }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 0.4, a: Math.random() * 0.5 + 0.2,
        col: Math.random() > 0.5 ? [0, 191, 255] : [138, 43, 226],
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.col.join(",")},${p.a})`; ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 110) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(0,191,255,${(1 - d / 110) * 0.11})`; ctx.lineWidth = 0.5; ctx.stroke();
          }
        }
      });
      animId = requestAnimationFrame(draw);
    };
    resize(); init(); draw();
    const rh = () => { resize(); init(); };
    window.addEventListener("resize", rh);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", rh); };
  }, []);
  return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", opacity: 0.75 }} />;
}

// ─── LOADING SCREEN ───────────────────────────────────────────────────────────

function LoadingScreen({ progress }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "#0A0A0A", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 99999, fontFamily: "'Jost',sans-serif" }}>
      <style>{G}</style>
      <div style={{ position: "relative", marginBottom: 36 }}>
        <div style={{ width: 84, height: 84, borderRadius: "50%", border: "1.5px solid rgba(0,191,255,0.25)", animation: "spin-slow 3s linear infinite", position: "relative" }}>
          <div style={{ position: "absolute", top: -4, left: "50%", transform: "translateX(-50%)", width: 8, height: 8, borderRadius: "50%", background: "#00BFFF", boxShadow: "0 0 12px #00BFFF, 0 0 24px #00BFFF" }} />
        </div>
        <div style={{ position: "absolute", inset: 10, borderRadius: "50%", border: "1.5px solid rgba(138,43,226,0.35)", animation: "spin-slow 2s linear infinite reverse" }}>
          <div style={{ position: "absolute", bottom: -4, left: "50%", transform: "translateX(-50%)", width: 8, height: 8, borderRadius: "50%", background: "#8A2BE2", boxShadow: "0 0 12px #8A2BE2" }} />
        </div>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: "#00BFFF", letterSpacing: 2 }}>S</div>
      </div>
      <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 34, letterSpacing: 10, color: "#fff", marginBottom: 6 }}>SMARTBUY</div>
      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: 4, marginBottom: 36 }}>PREMIUM COMMERCE</div>
      <div style={{ width: 220, height: 2, background: "rgba(255,255,255,0.08)", borderRadius: 2, overflow: "hidden" }}>
        <div style={{ height: "100%", borderRadius: 2, background: "linear-gradient(90deg,#00BFFF,#8A2BE2)", width: `${Math.min(progress, 100)}%`, transition: "width 0.15s ease", boxShadow: "0 0 12px rgba(0,191,255,0.6)" }} />
      </div>
      <div style={{ marginTop: 12, fontSize: 11, color: "rgba(255,255,255,0.28)", letterSpacing: 3 }}>{Math.floor(Math.min(progress, 100))}%</div>
    </div>
  );
}

// ─── TOAST ────────────────────────────────────────────────────────────────────

function Toast({ msg }) {
  return (
    <div style={{ position: "fixed", top: 88, right: 20, zIndex: 9998, padding: "12px 20px", background: "rgba(10,10,10,0.96)", border: "1px solid rgba(0,191,255,0.4)", borderRadius: 12, color: "#fff", fontSize: 14, fontFamily: "'Jost',sans-serif", backdropFilter: "blur(20px)", animation: "notif-in 0.4s ease forwards", boxShadow: "0 4px 30px rgba(0,191,255,0.2)", maxWidth: 320 }}>
      ✅ {msg}
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

function Navbar({ cartCount, cartBounce, mobileOpen, setMobileOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <>
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, padding: "18px 36px", display: "flex", alignItems: "center", justifyContent: "space-between", transition: "all 0.5s ease", background: scrolled ? "rgba(10,10,10,0.92)" : "transparent", backdropFilter: scrolled ? "blur(24px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none", fontFamily: "'Jost',sans-serif" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "none" }}>
          <div style={{ width: 38, height: 38, borderRadius: 11, background: "linear-gradient(135deg,#00BFFF,#8A2BE2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, fontWeight: 900, color: "#fff", boxShadow: "0 0 18px rgba(0,191,255,0.45)" }}>S</div>
          <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, letterSpacing: 4, color: "#fff" }}>SMARTBUY</span>
        </div>

        {/* Links - desktop */}
        <div className="hide-mob" style={{ display: "flex", gap: 36, alignItems: "center" }}>
          {["Home", "Products", "Deals", "Categories", "About"].map(l => <a key={l} href="#" className="nav-lnk">{l}</a>)}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ color: "rgba(255,255,255,0.55)", cursor: "none" }}><Search size={20} /></div>
          <div style={{ position: "relative", cursor: "none" }}>
            <ShoppingCart size={22} color={cartBounce ? "#00BFFF" : "rgba(255,255,255,0.75)"} style={{ transition: "all 0.3s", transform: cartBounce ? "scale(1.35) rotate(-12deg)" : "scale(1)", filter: cartBounce ? "drop-shadow(0 0 8px #00BFFF)" : "none" }} />
            {cartCount > 0 && <div style={{ position: "absolute", top: -8, right: -8, width: 18, height: 18, borderRadius: "50%", background: "linear-gradient(135deg,#00BFFF,#8A2BE2)", fontSize: 10, fontWeight: 700, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>{cartCount}</div>}
          </div>
          <button className="show-mob" onClick={() => setMobileOpen(!mobileOpen)} style={{ background: "none", border: "none", color: "#fff", cursor: "none", display: "none" }}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{ position: "fixed", top: 72, left: 0, right: 0, zIndex: 999, background: "rgba(10,10,10,0.97)", backdropFilter: "blur(24px)", borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "24px 36px", display: "flex", flexDirection: "column", gap: 20, fontFamily: "'Jost',sans-serif" }}>
          {["Home", "Products", "Deals", "Categories", "About"].map(l => <a key={l} href="#" className="nav-lnk" style={{ fontSize: 18 }}>{l}</a>)}
        </div>
      )}
    </>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  const floats = ["📱", "🥽", "⌚", "🎧", "💻", "🤖"];
  return (
    <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: "100px 32px 80px" }}>
      {/* Ambient orbs */}
      {[["15%","20%","#00BFFF","8s"], ["70%","65%","#8A2BE2","11s"], ["80%","15%","#00BFFF","9s"]].map(([l,t,c,dur],i) => (
        <div key={i} style={{ position:"absolute", left:l, top:t, width:420, height:420, borderRadius:"50%", background:`radial-gradient(circle,${c}18 0%,transparent 70%)`, filter:"blur(50px)", animation:`orb-drift ${dur} ease-in-out infinite`, animationDelay:`${i*2}s`, pointerEvents:"none" }} />
      ))}

      {/* Grid */}
      <div style={{ position:"absolute", inset:0, opacity:0.04, backgroundImage:"linear-gradient(rgba(0,191,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(0,191,255,1) 1px,transparent 1px)", backgroundSize:"64px 64px", pointerEvents:"none" }} />

      <ParticleCanvas />

      {/* Floating emojis */}
      {floats.map((e, i) => (
        <div key={i} style={{ position:"absolute", fontSize: 28+((i*7)%24), opacity: 0.12+((i%3)*0.06), animation:`float ${5+i*1.2}s ease-in-out infinite`, animationDelay:`${i*0.6}s`, left:`${6+i*15}%`, top:`${i%2===0?12:58}%`, filter:`drop-shadow(0 0 12px ${i%2===0?"#00BFFF":"#8A2BE2"})`, pointerEvents:"none" }}>{e}</div>
      ))}

      {/* Content */}
      <div style={{ position:"relative", zIndex:2, textAlign:"center", maxWidth:960, margin:"0 auto" }}>
        {/* Pill badge */}
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"6px 18px", borderRadius:100, background:"rgba(0,191,255,0.1)", border:"1px solid rgba(0,191,255,0.3)", color:"#00BFFF", fontSize:11, fontWeight:700, letterSpacing:2.5, marginBottom:36, textTransform:"uppercase", animation:"fade-up 0.9s ease both" }}>
          <span style={{ width:7, height:7, borderRadius:"50%", background:"#00BFFF", boxShadow:"0 0 8px #00BFFF", display:"inline-block" }} />
          New Season 2026 — Premium Collection Live
        </div>

        {/* Headline */}
        <h1 className="hero-h1" style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(56px,10vw,124px)", lineHeight:0.92, letterSpacing:5, color:"#fff", marginBottom:10, animation:"fade-up 0.9s ease 0.15s both" }}>
          Smart Shopping
        </h1>
        <h1 className="hero-h1" style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(56px,10vw,124px)", lineHeight:0.92, letterSpacing:5, marginBottom:36, background:"linear-gradient(90deg,#00BFFF,#8A2BE2,#00BFFF,#8A2BE2)", backgroundSize:"200% auto", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", animation:"shimmer 3.5s linear infinite, fade-up 0.9s ease 0.3s both" }}>
          Starts Here
        </h1>

        <p style={{ fontSize:17, color:"rgba(255,255,255,0.55)", maxWidth:560, margin:"0 auto 52px", lineHeight:1.75, fontWeight:300, animation:"fade-up 0.9s ease 0.45s both" }}>
          Discover the future of luxury commerce. Premium products, lightning-fast delivery, and an experience that redefines what shopping can be.
        </p>

        {/* CTAs */}
        <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap", animation:"fade-up 0.9s ease 0.6s both" }}>
          <button className="btn-rip" style={{ padding:"16px 44px", borderRadius:50, background:"linear-gradient(135deg,#00BFFF,#0070E0)", border:"none", color:"#fff", fontSize:15, fontWeight:700, letterSpacing:0.5, cursor:"none", fontFamily:"'Jost',sans-serif", boxShadow:"0 0 32px rgba(0,191,255,0.4),0 0 64px rgba(0,191,255,0.1)", display:"flex", alignItems:"center", gap:8, transition:"transform 0.3s,box-shadow 0.3s" }}
            onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.06)";e.currentTarget.style.boxShadow="0 0 50px rgba(0,191,255,0.6),0 0 80px rgba(0,191,255,0.2)";}}
            onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow="0 0 32px rgba(0,191,255,0.4),0 0 64px rgba(0,191,255,0.1)";}}>
            Shop Now <ArrowRight size={18} />
          </button>
          <button className="btn-rip" style={{ padding:"16px 44px", borderRadius:50, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.18)", color:"#fff", fontSize:15, fontWeight:600, letterSpacing:0.5, cursor:"none", fontFamily:"'Jost',sans-serif", backdropFilter:"blur(12px)", transition:"all 0.3s" }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor="#8A2BE2";e.currentTarget.style.boxShadow="0 0 24px rgba(138,43,226,0.35)";e.currentTarget.style.transform="scale(1.06)";}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.18)";e.currentTarget.style.boxShadow="none";e.currentTarget.style.transform="scale(1)";}}>
            Explore Deals ✦
          </button>
        </div>

        {/* Stats */}
        <div style={{ display:"flex", gap:56, justifyContent:"center", marginTop:72, flexWrap:"wrap", animation:"fade-up 0.9s ease 0.75s both" }}>
          {[["50K+","Products"],["4.9★","Rating"],["2M+","Customers"],["99%","Satisfaction"]].map(([n,l])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:30, fontWeight:900, color:"#00BFFF", fontFamily:"'Bebas Neue',sans-serif", letterSpacing:1 }}>{n}</div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.38)", letterSpacing:2.5, textTransform:"uppercase", marginTop:4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{ position:"absolute", bottom:32, left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:8, animation:"float 2.5s ease-in-out infinite", opacity:0.45 }}>
        <div style={{ width:1, height:44, background:"linear-gradient(to bottom,transparent,#00BFFF)" }} />
        <div style={{ fontSize:10, letterSpacing:3, color:"rgba(255,255,255,0.4)", textTransform:"uppercase" }}>Scroll</div>
      </div>
    </section>
  );
}

// ─── PRODUCT TICKER ───────────────────────────────────────────────────────────

function Ticker() {
  const items = ["📱 Quantum Pro X1", "🎧 Apex Sound Pro", "⌚ Cyber Watch Ultra", "🥽 NexGen Vision AR", "💾 HyperDrive SSD", "🎮 Plasma Gamepad Pro", "📱 Quantum Pro X1", "🎧 Apex Sound Pro", "⌚ Cyber Watch Ultra", "🥽 NexGen Vision AR"];
  return (
    <div style={{ overflow:"hidden", borderTop:"1px solid rgba(255,255,255,0.06)", borderBottom:"1px solid rgba(255,255,255,0.06)", padding:"14px 0", background:"rgba(0,191,255,0.03)" }}>
      <div style={{ display:"flex", gap:48, whiteSpace:"nowrap", animation:"ticker 22s linear infinite", width:"max-content" }}>
        {items.map((it,i)=>(
          <span key={i} style={{ fontSize:13, color:"rgba(255,255,255,0.45)", fontWeight:500, letterSpacing:1 }}>{it} <span style={{ color:"rgba(0,191,255,0.5)", margin:"0 8px" }}>✦</span></span>
        ))}
      </div>
    </div>
  );
}

// ─── FEATURED PRODUCTS ────────────────────────────────────────────────────────

function FeaturedProducts({ products, onAddToCart, wishlist, onToggleWishlist }) {
  const [hov, setHov] = useState(null);

  return (
    <section style={{ padding:"110px 32px", maxWidth:1400, margin:"0 auto" }}>
      <div style={{ textAlign:"center", marginBottom:72 }}>
        <div style={{ fontSize:11, letterSpacing:4, color:"#00BFFF", textTransform:"uppercase", marginBottom:14, fontWeight:700 }}>✦ Featured Collection ✦</div>
        <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(40px,6vw,76px)", letterSpacing:4, lineHeight:1 }}>Premium Products</h2>
        <p style={{ color:"rgba(255,255,255,0.45)", marginTop:18, fontSize:16, fontWeight:300 }}>Handpicked for excellence. Curated for you.</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))", gap:24 }}>
        {products.map((p, i) => (
          <div key={p.id} className="prod-card" style={{ animationDelay:`${i*0.1}s` }}
            onMouseEnter={() => setHov(p.id)} onMouseLeave={() => setHov(null)}>
            <div className="prod-inner" style={{ background:"rgba(255,255,255,0.04)", border:`1px solid ${hov===p.id?"rgba(0,191,255,0.3)":"rgba(255,255,255,0.07)"}`, borderRadius:22, overflow:"hidden", boxShadow:hov===p.id?"0 24px 60px rgba(0,191,255,0.12),0 0 40px rgba(138,43,226,0.07)":"none" }}>
              {/* Image area */}
              <div style={{ height:210, position:"relative", background:`linear-gradient(135deg,${p.c1}20,${p.c2}20)`, display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden" }}>
                <div style={{ position:"absolute", inset:0, background:`radial-gradient(circle at 50% 55%,${p.c1}40 0%,transparent 70%)`, opacity:hov===p.id?1:0.5, transition:"opacity 0.4s" }} />
                <div style={{ position:"absolute", top:14, left:14, padding:"4px 11px", borderRadius:7, background:BADGE_COLORS[p.badge], fontSize:10, fontWeight:800, letterSpacing:1.5, color:"#fff", textTransform:"uppercase" }}>{p.badge}</div>
                <button onClick={() => onToggleWishlist(p.id)} style={{ position:"absolute", top:10, right:10, background:"rgba(0,0,0,0.5)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"50%", width:38, height:38, display:"flex", alignItems:"center", justifyContent:"center", cursor:"none", transition:"all 0.3s" }}>
                  <Heart size={16} fill={wishlist.has(p.id)?"#FF4500":"none"} color={wishlist.has(p.id)?"#FF4500":"rgba(255,255,255,0.55)"} />
                </button>
                <div style={{ fontSize:78, transform:hov===p.id?"scale(1.22)":"scale(1)", transition:"transform 0.4s ease", filter:`drop-shadow(0 0 22px ${p.c1}77)`, position:"relative", zIndex:1 }}>{p.icon}</div>
              </div>

              {/* Info */}
              <div style={{ padding:"22px 22px 26px" }}>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.38)", letterSpacing:2, textTransform:"uppercase", marginBottom:6 }}>{p.sub}</div>
                <h3 style={{ fontSize:19, fontWeight:700, marginBottom:10, color:"#fff" }}>{p.name}</h3>
                <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:18 }}>
                  {[...Array(5)].map((_,j)=><Star key={j} size={12} fill={j<Math.floor(p.rating)?"#FFD700":"none"} color={j<Math.floor(p.rating)?"#FFD700":"rgba(255,255,255,0.18)"} />)}
                  <span style={{ fontSize:12, color:"rgba(255,255,255,0.45)" }}>{p.rating} ({p.reviews.toLocaleString()})</span>
                </div>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <div>
                    <span style={{ fontSize:24, fontWeight:800, color:"#00BFFF" }}>${p.price.toLocaleString()}</span>
                    <span style={{ fontSize:13, color:"rgba(255,255,255,0.28)", textDecoration:"line-through", marginLeft:8 }}>${p.orig.toLocaleString()}</span>
                  </div>
                  <button onClick={() => onAddToCart(p)} className="btn-rip" style={{ padding:"10px 20px", borderRadius:10, background:"linear-gradient(135deg,#00BFFF,#0060CC)", border:"none", color:"#fff", fontSize:13, fontWeight:700, cursor:"none", fontFamily:"'Jost',sans-serif", boxShadow:hov===p.id?"0 0 22px rgba(0,191,255,0.45)":"none", transition:"box-shadow 0.3s", display:"flex", alignItems:"center", gap:6 }}>
                    <ShoppingCart size={14} /> Add
                  </button>
                </div>
                <div style={{ marginTop:14, padding:"6px 14px", borderRadius:8, background:"rgba(255,69,0,0.1)", border:"1px solid rgba(255,69,0,0.2)", fontSize:12, color:"#FF7043", fontWeight:600, textAlign:"center" }}>
                  Save ${p.orig-p.price} — {Math.round((1-p.price/p.orig)*100)}% OFF
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── CATEGORIES ───────────────────────────────────────────────────────────────

function CategoriesSection({ categories }) {
  return (
    <section style={{ padding:"90px 32px", background:"rgba(255,255,255,0.02)", borderTop:"1px solid rgba(255,255,255,0.05)", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth:1400, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:60 }}>
          <div style={{ fontSize:11, letterSpacing:4, color:"#8A2BE2", textTransform:"uppercase", marginBottom:14, fontWeight:700 }}>✦ Browse ✦</div>
          <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(36px,5vw,64px)", letterSpacing:4 }}>Shop by Category</h2>
        </div>
        <div style={{ display:"flex", gap:20, justifyContent:"center", flexWrap:"wrap" }}>
          {categories.map((cat, i) => (
            <div key={cat.name} className="cat-card" style={{ flex:"1 1 170px", maxWidth:210, minWidth:145, padding:"36px 20px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:22, textAlign:"center", cursor:"none", position:"relative", overflow:"hidden", animationDelay:`${i*0.1}s` }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=cat.color+"55";e.currentTarget.style.background=cat.color+"11";e.currentTarget.style.boxShadow=`0 24px 50px ${cat.color}22`;}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.08)";e.currentTarget.style.background="rgba(255,255,255,0.04)";e.currentTarget.style.boxShadow="none";}}>
              <div style={{ fontSize:50, marginBottom:18, filter:`drop-shadow(0 0 14px ${cat.color}77)` }}>{cat.icon}</div>
              <div style={{ fontSize:16, fontWeight:700, color:"#fff", marginBottom:7 }}>{cat.name}</div>
              <div style={{ fontSize:12, color:cat.color, fontWeight:600 }}>{cat.count}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── DEAL COUNTDOWN ───────────────────────────────────────────────────────────

function DealCountdown({ h, m, s, pad, products, onAddToCart }) {
  const Box = ({ val, label }) => (
    <div style={{ textAlign:"center" }}>
      <div style={{ width:82, height:82, borderRadius:16, background:"rgba(0,191,255,0.08)", border:"1px solid rgba(0,191,255,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Bebas Neue',sans-serif", fontSize:44, letterSpacing:2, color:"#00BFFF", marginBottom:8, boxShadow:"0 0 24px rgba(0,191,255,0.15)", animation:"glow-pulse 2.2s ease-in-out infinite" }}>{pad(val)}</div>
      <div style={{ fontSize:10, letterSpacing:2.5, color:"rgba(255,255,255,0.38)", textTransform:"uppercase" }}>{label}</div>
    </div>
  );
  return (
    <section style={{ padding:"100px 32px", maxWidth:1400, margin:"0 auto" }}>
      <div style={{ borderRadius:34, overflow:"hidden", position:"relative", background:"linear-gradient(135deg,rgba(0,50,120,0.35) 0%,rgba(60,0,110,0.35) 100%)", border:"1px solid rgba(0,191,255,0.14)", padding:"64px 44px" }}>
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at 25% 50%,rgba(0,191,255,0.07) 0%,transparent 55%),radial-gradient(ellipse at 75% 50%,rgba(138,43,226,0.08) 0%,transparent 55%)", pointerEvents:"none" }} />
        <div style={{ position:"relative", zIndex:1 }}>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:10, padding:"6px 22px", borderRadius:100, background:"rgba(255,69,0,0.15)", border:"1px solid rgba(255,69,0,0.32)", color:"#FF7043", fontSize:11, fontWeight:700, letterSpacing:2.5, textTransform:"uppercase", marginBottom:26 }}>
              <span style={{ width:8, height:8, borderRadius:"50%", background:"#FF4500", display:"inline-block", animation:"pulse-ring 1.6s ease-out infinite" }} />
              Flash Sale — Limited Time Only
            </div>
            <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(38px,6vw,76px)", letterSpacing:4, marginBottom:36 }}>Deal Ends In</h2>
            <div style={{ display:"flex", gap:22, justifyContent:"center", alignItems:"center" }}>
              <Box val={h} label="Hours" />
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:50, color:"#00BFFF", marginTop:-24, opacity:0.8 }}>:</div>
              <Box val={m} label="Minutes" />
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:50, color:"#00BFFF", marginTop:-24, opacity:0.8 }}>:</div>
              <Box val={s} label="Seconds" />
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))", gap:20 }}>
            {products.map(p => (
              <div key={p.id} className="deal-row" style={{ background:"rgba(255,255,255,0.04)", borderRadius:16, border:"1px solid rgba(255,255,255,0.08)", padding:"22px", display:"flex", alignItems:"center", gap:18, transition:"all 0.3s" }}>
                <div style={{ fontSize:50, filter:`drop-shadow(0 0 12px ${p.c1}88)`, flexShrink:0 }}>{p.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:15, fontWeight:700, color:"#fff", marginBottom:5 }}>{p.name}</div>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <span style={{ fontSize:20, fontWeight:800, color:"#00BFFF" }}>${p.price.toLocaleString()}</span>
                    <span style={{ fontSize:12, color:"rgba(255,255,255,0.28)", textDecoration:"line-through" }}>${p.orig.toLocaleString()}</span>
                  </div>
                </div>
                <button onClick={() => onAddToCart(p)} style={{ padding:"9px 18px", borderRadius:9, background:"linear-gradient(135deg,#FF4500,#FF8C00)", border:"none", color:"#fff", fontSize:12, fontWeight:700, cursor:"none", fontFamily:"'Jost',sans-serif", whiteSpace:"nowrap", flexShrink:0 }}>Grab Deal</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── WHY SMARTBUY ─────────────────────────────────────────────────────────────

function WhySmartBuy({ features }) {
  return (
    <section style={{ padding:"100px 32px", maxWidth:1400, margin:"0 auto" }}>
      <div style={{ textAlign:"center", marginBottom:68 }}>
        <div style={{ fontSize:11, letterSpacing:4, color:"#00BFFF", textTransform:"uppercase", marginBottom:14, fontWeight:700 }}>✦ Why Us ✦</div>
        <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(38px,6vw,76px)", letterSpacing:4 }}>Why Choose SmartBuy</h2>
        <p style={{ color:"rgba(255,255,255,0.45)", marginTop:18, fontSize:16, fontWeight:300 }}>Excellence in every dimension</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:24 }}>
        {features.map((f, i) => (
          <div key={f.title} className="feat-card" style={{ padding:"44px 34px", borderRadius:26, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", textAlign:"center", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:-24, right:-24, width:130, height:130, borderRadius:"50%", background:`radial-gradient(circle,${f.color}28 0%,transparent 70%)`, filter:"blur(24px)", pointerEvents:"none" }} />
            <div style={{ width:74, height:74, borderRadius:20, margin:"0 auto 26px", background:`${f.color}14`, border:`1px solid ${f.color}35`, display:"flex", alignItems:"center", justifyContent:"center", color:f.color, boxShadow:`0 0 24px ${f.color}22` }}>{f.icon}</div>
            <h3 style={{ fontSize:21, fontWeight:700, marginBottom:14, color:"#fff" }}>{f.title}</h3>
            <p style={{ fontSize:14, color:"rgba(255,255,255,0.48)", lineHeight:1.75 }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

function Testimonials({ testimonials, idx, setIdx }) {
  const t = testimonials[idx];
  return (
    <section style={{ padding:"100px 32px", background:"rgba(255,255,255,0.02)", borderTop:"1px solid rgba(255,255,255,0.05)", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth:860, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:68 }}>
          <div style={{ fontSize:11, letterSpacing:4, color:"#8A2BE2", textTransform:"uppercase", marginBottom:14, fontWeight:700 }}>✦ Reviews ✦</div>
          <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(38px,6vw,76px)", letterSpacing:4 }}>What Customers Say</h2>
        </div>

        <div key={idx} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:30, padding:"56px 52px", textAlign:"center", position:"relative", animation:"scale-in 0.5s ease both" }}>
          <div style={{ position:"absolute", top:22, left:30, fontFamily:"'Bebas Neue',sans-serif", fontSize:100, color:"rgba(0,191,255,0.1)", lineHeight:1, pointerEvents:"none" }}>"</div>
          <div style={{ fontSize:64, marginBottom:22 }}>{t.avatar}</div>
          <div style={{ display:"flex", justifyContent:"center", gap:5, marginBottom:28 }}>
            {[...Array(t.rating)].map((_,i)=><Star key={i} size={20} fill="#FFD700" color="#FFD700" style={{ animation:`twinkle ${1+i*0.22}s ease-in-out infinite` }} />)}
          </div>
          <p style={{ fontSize:19, color:"rgba(255,255,255,0.82)", lineHeight:1.75, fontWeight:300, fontStyle:"italic", marginBottom:34, maxWidth:580, margin:"0 auto 34px" }}>"{t.text}"</p>
          <div style={{ fontWeight:700, fontSize:17, color:"#fff", marginBottom:5 }}>{t.name}</div>
          <div style={{ fontSize:13, color:"#00BFFF", letterSpacing:1 }}>{t.role}</div>
        </div>

        {/* Dots */}
        <div style={{ display:"flex", justifyContent:"center", gap:10, marginTop:30 }}>
          {testimonials.map((_,i)=>(
            <button key={i} onClick={()=>setIdx(i)} style={{ width:i===idx?30:8, height:8, borderRadius:4, background:i===idx?"#00BFFF":"rgba(255,255,255,0.2)", border:"none", cursor:"none", transition:"all 0.35s ease", boxShadow:i===idx?"0 0 12px rgba(0,191,255,0.55)":"none" }} />
          ))}
        </div>

        {/* Arrows */}
        <div style={{ display:"flex", justifyContent:"center", gap:14, marginTop:22 }}>
          {[<ChevronLeft size={20}/>,<ChevronRight size={20}/>].map((icon,i)=>(
            <button key={i} onClick={()=>setIdx(i===0?(idx-1+testimonials.length)%testimonials.length:(idx+1)%testimonials.length)}
              style={{ width:46, height:46, borderRadius:"50%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", cursor:"none", transition:"all 0.3s" }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="#00BFFF";e.currentTarget.style.color="#00BFFF";e.currentTarget.style.boxShadow="0 0 16px rgba(0,191,255,0.3)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.1)";e.currentTarget.style.color="#fff";e.currentTarget.style.boxShadow="none";}}>
              {icon}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── NEWSLETTER ───────────────────────────────────────────────────────────────

function Newsletter({ email, setEmail, onSubscribe, subscribed }) {
  return (
    <section style={{ padding:"100px 32px" }}>
      <div style={{ maxWidth:720, margin:"0 auto", textAlign:"center", padding:"76px 52px", borderRadius:34, background:"linear-gradient(135deg,rgba(0,60,130,0.22),rgba(70,0,120,0.22))", border:"1px solid rgba(0,191,255,0.14)", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at 50% 0%,rgba(0,191,255,0.1) 0%,transparent 65%)", pointerEvents:"none" }} />
        <div style={{ position:"relative", zIndex:1 }}>
          <div style={{ fontSize:52, marginBottom:18 }}>✉️</div>
          <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:56, letterSpacing:4, marginBottom:18 }}>Stay in the Loop</h2>
          <p style={{ color:"rgba(255,255,255,0.48)", fontSize:16, marginBottom:44, lineHeight:1.65 }}>Get exclusive deals, early launches & insider offers. Join 2M+ smart shoppers.</p>
          {subscribed ? (
            <div style={{ padding:"22px 36px", borderRadius:16, background:"rgba(0,191,255,0.1)", border:"1px solid rgba(0,191,255,0.3)", color:"#00BFFF", fontSize:19, fontWeight:600 }}>🎉 You're in! Welcome to SmartBuy.</div>
          ) : (
            <div style={{ display:"flex", gap:12, maxWidth:500, margin:"0 auto", flexWrap:"wrap", justifyContent:"center" }}>
              <input type="email" placeholder="your@email.com" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&onSubscribe()} style={{ flex:1, minWidth:200, padding:"16px 24px", borderRadius:12, background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.14)", color:"#fff", fontSize:15, fontFamily:"'Jost',sans-serif", outline:"none", cursor:"text" }} />
              <button onClick={onSubscribe} className="btn-rip" style={{ padding:"16px 34px", borderRadius:12, background:"linear-gradient(135deg,#00BFFF,#8A2BE2)", border:"none", color:"#fff", fontSize:15, fontWeight:700, cursor:"none", fontFamily:"'Jost',sans-serif", boxShadow:"0 0 32px rgba(0,191,255,0.3)", display:"flex", alignItems:"center", gap:8, transition:"all 0.3s" }}
                onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.06)";e.currentTarget.style.boxShadow="0 0 48px rgba(0,191,255,0.5)";}}
                onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow="0 0 32px rgba(0,191,255,0.3)";}}>
                Subscribe <Send size={16}/>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  const links = { Company:["About Us","Careers","Press","Blog"], Shop:["Electronics","Gaming","Fashion","Deals"], Support:["Help Center","Returns","Track Order","Contact"], Legal:["Privacy Policy","Terms","Cookies","Sitemap"] };
  const socials = [<Instagram size={17}/>, <Twitter size={17}/>, <Facebook size={17}/>, <Youtube size={17}/>];
  return (
    <footer style={{ borderTop:"1px solid rgba(255,255,255,0.07)", padding:"68px 32px 36px", fontFamily:"'Jost',sans-serif" }}>
      <div style={{ maxWidth:1400, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))", gap:52, marginBottom:68 }}>
          {/* Brand */}
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
              <div style={{ width:38, height:38, borderRadius:11, background:"linear-gradient(135deg,#00BFFF,#8A2BE2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17, fontWeight:900, color:"#fff" }}>S</div>
              <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22, letterSpacing:4 }}>SMARTBUY</span>
            </div>
            <p style={{ color:"rgba(255,255,255,0.38)", fontSize:14, lineHeight:1.75, maxWidth:210 }}>Premium commerce redefined. Experience shopping at the speed of thought.</p>
            <div style={{ display:"flex", gap:10, marginTop:26 }}>
              {socials.map((icon,i)=>(
                <div key={i} className="soc-icon" style={{ width:40, height:40, borderRadius:10, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,0.5)", cursor:"none" }}>{icon}</div>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <div style={{ fontSize:12, fontWeight:700, letterSpacing:2.5, color:"#fff", textTransform:"uppercase", marginBottom:22 }}>{heading}</div>
              <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                {items.map(item=><a key={item} href="#" className="foot-link">{item}</a>)}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ paddingTop:32, borderTop:"1px solid rgba(255,255,255,0.06)", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
          <div style={{ color:"rgba(255,255,255,0.28)", fontSize:13 }}>© 2026 SmartBuy Inc. All rights reserved.</div>
          <div style={{ color:"rgba(255,255,255,0.28)", fontSize:13 }}>Crafted with ♥ for the future of commerce</div>
        </div>
      </div>
    </footer>
  );
}

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────

export default function SmartBuy() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [cartBounce, setCartBounce] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [testIdx, setTestIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(6 * 3600 + 23 * 60 + 47);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [cursor, setCursor] = useState({ x: -300, y: -300 });
  const [toast, setToast] = useState(null);
  const [wishlist, setWishlist] = useState(new Set());

  // Loading
  useEffect(() => {
    const iv = setInterval(() => {
      setProgress(p => {
        const next = Math.min(p + Math.random() * 11 + 4, 100);
        if (next >= 100) { clearInterval(iv); setTimeout(() => setLoading(false), 500); }
        return next;
      });
    }, 130);
    return () => clearInterval(iv);
  }, []);

  // Countdown
  useEffect(() => {
    const t = setInterval(() => setTimeLeft(t => t > 0 ? t - 1 : 0), 1000);
    return () => clearInterval(t);
  }, []);

  // Testimonial auto-slide
  useEffect(() => {
    const t = setInterval(() => setTestIdx(i => (i + 1) % TESTIMONIALS.length), 5500);
    return () => clearInterval(t);
  }, []);

  // Cursor tracking
  useEffect(() => {
    const move = e => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const h = Math.floor(timeLeft / 3600);
  const m = Math.floor((timeLeft % 3600) / 60);
  const s = timeLeft % 60;
  const pad = n => String(n).padStart(2, "0");

  const addToCart = product => {
    setCartCount(c => c + 1);
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 650);
    setToast(`${product.name} added to cart!`);
    setTimeout(() => setToast(null), 3200);
  };

  const toggleWishlist = id => setWishlist(prev => {
    const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n;
  });

  const subscribe = () => {
    if (email) {
      setSubscribed(true);
      setToast("Welcome to SmartBuy! 🎉");
      setTimeout(() => setToast(null), 4000);
    }
  };

  if (loading) return <LoadingScreen progress={progress} />;

  return (
    <div style={{ background: "#0A0A0A", color: "#fff", fontFamily: "'Jost',sans-serif", overflowX: "hidden", cursor: "none", minHeight: "100vh", position: "relative" }}>
      <style>{G}</style>

      {/* Custom cursor glow */}
      <div style={{ position:"fixed", left:cursor.x-20, top:cursor.y-20, width:40, height:40, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,191,255,0.55) 0%,rgba(138,43,226,0.25) 50%,transparent 70%)", filter:"blur(8px)", pointerEvents:"none", zIndex:9999, mixBlendMode:"screen", transition:"left 0.06s,top 0.06s" }} />
      <div style={{ position:"fixed", left:cursor.x-3, top:cursor.y-3, width:6, height:6, borderRadius:"50%", background:"#00BFFF", boxShadow:"0 0 8px #00BFFF, 0 0 16px rgba(0,191,255,0.5)", pointerEvents:"none", zIndex:10000 }} />

      {toast && <Toast msg={toast} />}

      <Navbar cartCount={cartCount} cartBounce={cartBounce} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <HeroSection />
      <Ticker />
      <FeaturedProducts products={PRODUCTS} onAddToCart={addToCart} wishlist={wishlist} onToggleWishlist={toggleWishlist} />
      <CategoriesSection categories={CATEGORIES} />
      <DealCountdown h={h} m={m} s={s} pad={pad} products={PRODUCTS.slice(0, 3)} onAddToCart={addToCart} />
      <WhySmartBuy features={FEATURES} />
      <Testimonials testimonials={TESTIMONIALS} idx={testIdx} setIdx={setTestIdx} />
      <Newsletter email={email} setEmail={setEmail} onSubscribe={subscribe} subscribed={subscribed} />
      <Footer />
    </div>
  );
}
