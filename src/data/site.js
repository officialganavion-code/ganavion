import {
  FaSyringe,
  FaProcedures,
  FaBandAid,
  FaUserNurse,
  FaFlask,
  FaWheelchair,
  FaCapsules,
  FaHeartbeat,
  FaHandHoldingHeart,
} from "react-icons/fa";

export const BRAND = {
  name: "Ganavion",
  fullName: "Ganavion Medical Care & Medical Service",
  phone: "+91 9159922165",
  phoneRaw: "+919159922165",
  email: "officialganavion@gmail.com",
  address: "Rajalakshmi Mills Bus Stop, Trichy Rd, next to VGM Hospital, Coimbatore, Tamil Nadu 641005",
  hoursEn: "24 x 7 — Always available",
  hoursTa: "24 x 7 — எப்போதும் கிடைக்கிறது",
  socials: {
    facebook: "#",
    instagram: "#",
    youtube: "#",
    whatsapp: "https://wa.me/919159922165",
  },
};

// Hero background video (Pexels CDN, free for hotlink). Swap for brand-owned mp4 anytime.
export const HERO_VIDEO = "https://videos.pexels.com/video-files/4122849/4122849-uhd_2560_1440_25fps.mp4";
export const HERO_POSTER = "https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?auto=format&fit=crop&w=1600&q=80";

export const NAV = [
  { to: "/", key: "home" },
  { to: "/about", key: "about" },
  { to: "/services", key: "services" },
  { to: "/nutrition", key: "nutrition" },
  { to: "/doctors", key: "team" },
  { to: "/blog", key: "blog" },
  { to: "/contact", key: "contact" },
];

// 7 reasons — matches the PDF "Why Choose Us"
export const WHY_US = ["experienced", "fastResponse", "affordable", "personalized", "homeVisit", "professional", "complete"];

// 7 services from the official PDF + Home Care added next to Nursing
export const SERVICES = [
  { id: "iv", icon: FaSyringe, color: "from-rose-500 to-pink-600" },
  { id: "ryles", icon: FaProcedures, color: "from-blue-500 to-indigo-600" },
  { id: "dressing", icon: FaBandAid, color: "from-orange-500 to-amber-600" },
  { id: "nursing", icon: FaUserNurse, color: "from-cyan-500 to-blue-600" },
  { id: "homeCare", icon: FaHandHoldingHeart, color: "from-emerald-500 to-teal-600" },
  { id: "lab", icon: FaFlask, color: "from-lime-500 to-green-600" },
  { id: "physio", icon: FaWheelchair, color: "from-fuchsia-500 to-purple-600" },
  { id: "products", icon: FaCapsules, color: "from-teal-500 to-cyan-600" },
];

export const STATS = [
  { value: 20, suffix: "+", key: "staff" },
  { value: 50, suffix: "+", key: "families" },
  { value: 24, suffix: "x7", key: "care" },
  { value: 9, suffix: ".4★", key: "rating" },
];

// Real Ganavion team from the official PDF (9 members)
export const DOCTORS = [
  { id: "kodiarasu", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80", category: "ot" },
  { id: "naveen", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80", category: "ot" },
  { id: "harshini", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80", category: "physio" },
  { id: "balajiOt", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80", category: "ot" },
  { id: "abinaya", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80", category: "nursing" },
  { id: "shalini", img: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=600&q=80", category: "nursing" },
  { id: "keerthana", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80", category: "admin" },
  { id: "charan", img: "https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&w=600&q=80", category: "ot" },
  { id: "balajiWound", img: "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?auto=format&fit=crop&w=600&q=80", category: "wound" },
];

export const TESTIMONIAL_KEYS = ["suganya", "vimal", "anitha", "karthik"];

export const BLOG_KEYS = [
  { id: "elderly", img: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=900&q=80", date: "May 02, 2026" },
  { id: "recovery", img: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=900&q=80", date: "Apr 21, 2026" },
  { id: "physio", img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80", date: "Apr 09, 2026" },
  { id: "diabetes", img: "https://images.unsplash.com/photo-1504672281656-e4981d70414b?auto=format&fit=crop&w=900&q=80", date: "Mar 28, 2026" },
  { id: "lab", img: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=900&q=80", date: "Mar 12, 2026" },
  { id: "wound", img: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=900&q=80", date: "Feb 28, 2026" },
];

export const SPECIALTIES = [
  "IV / IM Injections", "Ryles Tube", "Catheter Care", "Wound Dressing",
  "Home Nursing", "Lab Tests", "Physiotherapy", "Medical Products",
];

export const VALUE_KEYS = ["compassion", "excellence", "family", "innovation", "access", "wellbeing"];

export const PACKAGE_KEYS = [
  { id: "basic", price: "₹ 12,000", popular: false },
  { id: "plus",  price: "₹ 22,000", popular: true  },
  { id: "prime", price: "₹ 38,000", popular: false },
];
