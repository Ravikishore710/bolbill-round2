```react
import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Mic,
  Square,
  PhoneIncoming,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  Volume2,
  VolumeX,
  Search,
  Command,
  X,
  ArrowRight,
  ArrowUpRight,
  RotateCcw,
  ShieldCheck,
  Clock,
  IndianRupee,
  Check,
  Plus,
  Minus,
  Trash2,
  SlidersHorizontal,
  TrendingUp,
  Globe,
  ChevronDown,
  Camera,
  History,
  BellRing,
  Wallet,
  Users,
  AlertTriangle,
  Copy,
  Layers,
  Wrench,
  Wind,
  Smartphone,
  Zap,
  CreditCard,
  Banknote,
  Upload,
  Percent,
  FileCheck2,
  Send,
  CheckCheck
} from 'lucide-react';

// ============================================================================
// 1. MULTI-TRADE WORKSHOP CATALOG, DICTIONARY & SEEDED JOBS
// ============================================================================

const TRADE_ICONS = {
  garage: Wrench,
  ac: Wind,
  mobile: Smartphone,
  electrical: Zap
};

const WORKSHOP_TRADES = [
  {
    id: 'garage',
    label: 'Two-Wheeler Garage',
    shortLabel: 'Garage',
    shopName: 'Deccan Auto Works',
    location: 'Madhapur, Hyderabad',
    upiId: 'deccanauto@okicici',
    accent: '#C85A36',
    technicians: [
      { id: 'tech-1', name: 'Imran Khan', role: 'Senior Mechanic', splitPct: 45 },
      { id: 'tech-2', name: 'Deepak Yadav', role: 'Service Tech', splitPct: 35 }
    ],
    proofLabel: 'Worn Clutch Plate & Fresh Motul 10W30 Seal',
    proofSub: '2 photos attached · Timestamp verified',
    voiceChips: [
      {
        label: 'Clutch plate + oil',
        transcript: 'Clutch plate kit 650 aur motul 10W30 engine oil 480 daal do',
        items: [
          { name: 'Clutch Plate Kit', price: 650, qty: 1, kind: 'PART' },
          { name: 'Motul 10W30 Engine Oil', price: 480, qty: 1, kind: 'PART' }
        ]
      },
      {
        label: 'Brake shoe + service',
        transcript: 'Rear brake shoe 220 aur general service labour 350 add karo',
        items: [
          { name: 'Rear Brake Shoe', price: 220, qty: 1, kind: 'PART' },
          { name: 'General Service Labour', price: 350, qty: 1, kind: 'LABOUR' }
        ]
      },
      {
        label: 'Chain kit + cable',
        transcript: 'Chain sprocket set 950 aur clutch cable 180 laga diya',
        items: [
          { name: 'Chain Sprocket Set', price: 950, qty: 1, kind: 'PART' },
          { name: 'Clutch Cable', price: 180, qty: 1, kind: 'PART' }
        ]
      }
    ],
    quickConsumables: [
      { name: 'Chain Spray Lube', price: 140, kind: 'PART' },
      { name: 'Foam Wash & Polish', price: 120, kind: 'LABOUR' },
      { name: 'NGK Spark Plug', price: 190, kind: 'PART' },
      { name: 'Air Filter Element', price: 210, kind: 'PART' }
    ],
    slangMap: [
      { spoken: 'Clutch plate 650 daal do', mapped: 'Clutch Plate Kit · PART · ₹650' },
      { spoken: 'Motul oil 480', mapped: 'Motul 10W30 Engine Oil · PART · ₹480' },
      { spoken: 'General service 350', mapped: 'General Service Labour · LABOUR · ₹350' },
      { spoken: 'Chain set 950 aur cable 180', mapped: '2 structured line items · ₹1,130' }
    ],
    initialJobs: [
      {
        id: 'job-g1',
        token: 'JOB-408',
        customerName: 'Ramesh Verma',
        phone: '+91 98490 31208',
        asset: 'Honda Activa 6G · TS09-FK-4421',
        delivery: '5:30 PM Today',
        lastVisit: '14 Oct · 14,200 km · Oil & Brake Shoe',
        warrantyNote: '6-month clutch warranty active',
        repeatWarning: 'Visited 25 days ago — verify clutch cable play free of charge',
        techId: 'tech-1',
        status: 'Awaiting Approval',
        paymentMethod: null,
        approvedAt: null,
        transcript: 'Clutch plate kit 650 aur motul 10W30 engine oil 480 daal do',
        items: [
          { id: 'g1-1', name: 'Clutch Plate Kit', price: 650, qty: 1, kind: 'PART' },
          { id: 'g1-2', name: 'Motul 10W30 Engine Oil', price: 480, qty: 1, kind: 'PART' },
          { id: 'g1-3', name: 'Clutch Assembly Labour', price: 250, qty: 1, kind: 'LABOUR' }
        ]
      },
      {
        id: 'job-g2',
        token: 'JOB-409',
        customerName: 'Vikramaditya Rao',
        phone: '+91 97015 88210',
        asset: 'Bajaj Pulsar N160 · TS07-JA-9012',
        delivery: '6:15 PM Today',
        lastVisit: '02 Nov · 9,850 km · Chain Sprocket Lube',
        warrantyNote: 'Next oil service due at 12,500 km',
        repeatWarning: null,
        techId: 'tech-2',
        status: 'In Bay',
        paymentMethod: null,
        approvedAt: null,
        transcript: 'Chain sprocket set 950 aur general service labour 350 add karo',
        items: [
          { id: 'g2-1', name: 'Chain Sprocket Set', price: 950, qty: 1, kind: 'PART' },
          { id: 'g2-2', name: 'General Service Labour', price: 350, qty: 1, kind: 'LABOUR' }
        ]
      },
      {
        id: 'job-g3',
        token: 'JOB-405',
        customerName: 'Srinivas Reddy',
        phone: '+91 90004 19283',
        asset: 'TVS Jupiter 125 · TS08-HL-1189',
        delivery: 'Delivered 2:10 PM',
        lastVisit: '18 Aug · 8,100 km · Front Disc Pad',
        warrantyNote: '3-month brake pad warranty',
        repeatWarning: null,
        techId: 'tech-1',
        status: 'Paid',
        paymentMethod: 'UPI',
        approvedAt: '01:45 PM',
        transcript: 'Front disc pad 380 aur engine oil 420 aur service labour 300',
        items: [
          { id: 'g3-1', name: 'Front Disc Brake Pad', price: 380, qty: 1, kind: 'PART' },
          { id: 'g3-2', name: 'Synthetic Engine Oil', price: 420, qty: 1, kind: 'PART' },
          { id: 'g3-3', name: 'General Service Labour', price: 300, qty: 1, kind: 'LABOUR' }
        ]
      }
    ],
    incomingCaller: {
      customerName: 'Pradeep Goud',
      phone: '+91 98661 45012',
      asset: 'Royal Enfield Classic 350 · TS09-EV-7721',
      delivery: '7:00 PM Today',
      lastVisit: '20 Sep · 18,400 km · Air Filter & Fork Seal',
      warrantyNote: 'Fork oil seal warranty active till Dec',
      repeatWarning: null,
      transcript: 'Rear brake pad 450 aur chain lube 140 aur wash labour 150',
      items: [
        { id: 'gc-1', name: 'Rear Brake Pad', price: 450, qty: 1, kind: 'PART' },
        { id: 'gc-2', name: 'Chain Spray Lube', price: 140, qty: 1, kind: 'PART' },
        { id: 'gc-3', name: 'Wash & Inspection Labour', price: 150, qty: 1, kind: 'LABOUR' }
      ]
    }
  },
  {
    id: 'ac',
    label: 'AC & Appliance',
    shortLabel: 'AC / Fridge',
    shopName: 'CoolBreeze Care',
    location: 'Kukatpally, Hyderabad',
    upiId: 'coolbreezecare@okaxis',
    accent: '#256B50',
    technicians: [
      { id: 'tech-a1', name: 'Salman Shaikh', role: 'HVAC Lead', splitPct: 40 },
      { id: 'tech-a2', name: 'Mahesh Naik', role: 'Field Technician', splitPct: 35 }
    ],
    proofLabel: 'R32 Manifold Pressure (125 PSI) & Jet-Cleaned Coil',
    proofSub: 'Gauge & fin photo verified',
    voiceChips: [
      {
        label: 'Gas top-up + jet wash',
        transcript: 'R32 gas topup 1450 aur foam jet wash labour 550 likh do',
        items: [
          { name: 'R32 Refrigerant Top-Up', price: 1450, qty: 1, kind: 'PART' },
          { name: 'Foam & Jet Wash Labour', price: 550, qty: 1, kind: 'LABOUR' }
        ]
      },
      {
        label: 'Capacitor + visiting',
        transcript: 'Dual run capacitor 420 aur technician visiting charge 250 jod do',
        items: [
          { name: 'Run Capacitor (50+5 uF)', price: 420, qty: 1, kind: 'PART' },
          { name: 'Technician Visiting Charge', price: 250, qty: 1, kind: 'LABOUR' }
        ]
      }
    ],
    quickConsumables: [
      { name: 'Drain Pipe Clamp', price: 90, kind: 'PART' },
      { name: 'Foam Insulation Tape', price: 75, kind: 'PART' },
      { name: 'Outdoor Bracket Bolt Check', price: 180, kind: 'LABOUR' }
    ],
    slangMap: [
      { spoken: 'R32 gas topup 1450', mapped: 'R32 Refrigerant Top-Up · PART · ₹1,450' },
      { spoken: 'Jet wash 550 likh do', mapped: 'Foam & Jet Wash Labour · LABOUR · ₹550' },
      { spoken: 'Dual capacitor 420', mapped: 'Run Capacitor (50+5 uF) · PART · ₹420' },
      { spoken: 'Visiting 250 jod do', mapped: 'Technician Visiting Charge · LABOUR · ₹250' }
    ],
    initialJobs: [
      {
        id: 'job-a1',
        token: 'AC-214',
        customerName: 'Ananya Deshmukh',
        phone: '+91 98201 44190',
        asset: 'Daikin 1.5T Split AC · Master Bedroom',
        delivery: '4:00 PM Today',
        lastVisit: '19 Aug · Jet Pump Wash & Filter Clean',
        warrantyNote: '90-day gas charging leak warranty',
        repeatWarning: null,
        techId: 'tech-a1',
        status: 'Awaiting Approval',
        paymentMethod: null,
        approvedAt: null,
        transcript: 'R32 gas topup 1450 aur foam jet wash labour 550 likh do',
        items: [
          { id: 'a1-1', name: 'R32 Refrigerant Top-Up', price: 1450, qty: 1, kind: 'PART' },
          { id: 'a1-2', name: 'Foam & Jet Wash Labour', price: 550, qty: 1, kind: 'LABOUR' }
        ]
      },
      {
        id: 'job-a2',
        token: 'AC-215',
        customerName: 'Suresh Kulkarni',
        phone: '+91 98230 77412',
        asset: 'LG Double-Door Fridge · Kitchen',
        delivery: 'Tomorrow 11:00 AM',
        lastVisit: '10 Nov · Door Gasket Alignment',
        warrantyNote: '1-year compressor relay check',
        repeatWarning: 'Service logged 18 days ago — verify defrost heater continuity',
        techId: 'tech-a2',
        status: 'In Bay',
        paymentMethod: null,
        approvedAt: null,
        transcript: 'Defrost timer 520 aur visiting charge 250 add karo',
        items: [
          { id: 'a2-1', name: 'Defrost Timer Relay', price: 520, qty: 1, kind: 'PART' },
          { id: 'a2-2', name: 'Technician Visiting Charge', price: 250, qty: 1, kind: 'LABOUR' }
        ]
      }
    ],
    incomingCaller: {
      customerName: 'Kavitha Menon',
      phone: '+91 99492 30118',
      asset: 'Voltas 1.5T Inverter Split AC',
      delivery: '5:45 PM Today',
      lastVisit: '04 Jun · Annual Dry Service',
      warrantyNote: 'PCB repair warranty valid',
      repeatWarning: null,
      transcript: 'Outdoor PCB repair labour 950 aur capacitor 420',
      items: [
        { id: 'ac-1', name: 'Outdoor PCB Repair Labour', price: 950, qty: 1, kind: 'LABOUR' },
        { id: 'ac-2', name: 'Run Capacitor (50+5 uF)', price: 420, qty: 1, kind: 'PART' }
      ]
    }
  },
  {
    id: 'mobile',
    label: 'Mobile & Laptop',
    shortLabel: 'Mobile',
    shopName: 'PixelFix Express',
    location: 'Ameerpet, Hyderabad',
    upiId: 'pixelfix@okhdfcbank',
    accent: '#6B4C9A',
    technicians: [
      { id: 'tech-m1', name: 'Arjun Shetty', role: 'Micro-Soldering Lead', splitPct: 45 },
      { id: 'tech-m2', name: 'Nikhil Verma', role: 'Laptop & Display Tech', splitPct: 35 }
    ],
    proofLabel: 'Flex Ribbon Macro Shot & True-Tone Calibration Pass',
    proofSub: 'Microscope bench photo attached',
    voiceChips: [
      {
        label: 'AMOLED combo + battery',
        transcript: 'AMOLED display assembly 2800 aur original spec battery 1150 daal do',
        items: [
          { name: 'AMOLED Display Assembly', price: 2800, qty: 1, kind: 'PART' },
          { name: 'Original Spec Battery', price: 1150, qty: 1, kind: 'PART' }
        ]
      },
      {
        label: 'Thermal paste + hinge',
        transcript: 'Laptop hinge rebuild labour 650 aur thermal paste clean 400 add karo',
        items: [
          { name: 'Display Hinge Rebuild Labour', price: 650, qty: 1, kind: 'LABOUR' },
          { name: 'Thermal Paste & Fan Clean', price: 400, qty: 1, kind: 'LABOUR' }
        ]
      }
    ],
    quickConsumables: [
      { name: 'B7000 Waterproof Frame Seal', price: 110, kind: 'PART' },
      { name: '9H Tempered Glass', price: 240, kind: 'PART' },
      { name: 'Board Diagnostics Labour', price: 150, kind: 'LABOUR' }
    ],
    slangMap: [
      { spoken: 'AMOLED combo 2800', mapped: 'AMOLED Display Assembly · PART · ₹2,800' },
      { spoken: 'Battery 1150 daal do', mapped: 'Original Spec Battery · PART · ₹1,150' },
      { spoken: 'Hinge repair 650', mapped: 'Display Hinge Rebuild · LABOUR · ₹650' },
      { spoken: 'Thermal paste 400', mapped: 'Thermal Paste & Fan Clean · LABOUR · ₹400' }
    ],
    initialJobs: [
      {
        id: 'job-m1',
        token: 'PX-109',
        customerName: 'Karthik Nair',
        phone: '+91 99001 55219',
        asset: 'OnePlus Nord CE 4 · Display & Cell',
        delivery: '3:00 PM Today',
        lastVisit: '11 Jul · USB-C Port Ultrasonic Clean',
        warrantyNote: '90-day display adhesive & touch warranty',
        repeatWarning: null,
        techId: 'tech-m1',
        status: 'Awaiting Approval',
        paymentMethod: null,
        approvedAt: null,
        transcript: 'AMOLED display assembly 2800 aur original spec battery 1150 daal do',
        items: [
          { id: 'm1-1', name: 'AMOLED Display Assembly', price: 2800, qty: 1, kind: 'PART' },
          { id: 'm1-2', name: 'Original Spec Battery', price: 1150, qty: 1, kind: 'PART' }
        ]
      },
      {
        id: 'job-m2',
        token: 'PX-110',
        customerName: 'Meera Krishnan',
        phone: '+91 98408 23011',
        asset: 'HP Pavilion 15 · Hinge & Cooling',
        delivery: '6:45 PM Today',
        lastVisit: '05 Nov · NVMe Slot Dust Blow',
        warrantyNote: '6-month fan bearing check',
        repeatWarning: 'Returned this month for thermal throttling — verify heatpipe contact',
        techId: 'tech-m2',
        status: 'In Bay',
        paymentMethod: null,
        approvedAt: null,
        transcript: 'Laptop hinge rebuild labour 650 aur thermal paste clean 400 add karo',
        items: [
          { id: 'm2-1', name: 'Display Hinge Rebuild Labour', price: 650, qty: 1, kind: 'LABOUR' },
          { id: 'm2-2', name: 'Thermal Paste & Fan Clean', price: 400, qty: 1, kind: 'LABOUR' }
        ]
      }
    ],
    incomingCaller: {
      customerName: 'Rohan Malhotra',
      phone: '+91 98114 72019',
      asset: 'iPhone 14 · Back Glass & Charging Flex',
      delivery: '7:30 PM Today',
      lastVisit: 'First Visit',
      warrantyNote: '60-day flex connector warranty',
      repeatWarning: null,
      transcript: 'Charging flex sub-board 1400 aur micro soldering labour 600',
      items: [
        { id: 'mc-1', name: 'Charging Flex Sub-Board', price: 1400, qty: 1, kind: 'PART' },
        { id: 'mc-2', name: 'Micro-Soldering Labour', price: 600, qty: 1, kind: 'LABOUR' }
      ]
    }
  },
  {
    id: 'electrical',
    label: 'Electrical & Motor',
    shortLabel: 'Electrical',
    shopName: 'VoltCraft Electricals',
    location: 'Secunderabad, Hyderabad',
    upiId: 'voltcraft@ybl',
    accent: '#9E6518',
    technicians: [
      { id: 'tech-e1', name: 'Rajeshwari Devi', role: 'Panel Specialist', splitPct: 45 },
      { id: 'tech-e2', name: 'Santosh Kumar', role: 'Motor & Winding Tech', splitPct: 35 }
    ],
    proofLabel: 'Scorched MCB Busbar & Polycab 2.5mm Batch Seal',
    proofSub: 'Clamp-meter load test attached',
    voiceChips: [
      {
        label: 'MCB + wire coil',
        transcript: '4-pole 32A MCB 950 aur 2.5mm copper wire coil 1100 likh do',
        items: [
          { name: '4-Pole 32A MCB', price: 950, qty: 1, kind: 'PART' },
          { name: '2.5 sq.mm Copper Wire Coil', price: 1100, qty: 1, kind: 'PART' }
        ]
      },
      {
        label: 'Starter + panel labour',
        transcript: 'DOL starter unit 780 aur DB panel fitting labour 450 add karo',
        items: [
          { name: 'DOL Starter Unit', price: 780, qty: 1, kind: 'PART' },
          { name: 'DB Panel Testing & Labour', price: 450, qty: 1, kind: 'LABOUR' }
        ]
      }
    ],
    quickConsumables: [
      { name: 'Copper Lug & Tie Pack', price: 85, kind: 'PART' },
      { name: 'FR Insulation Tape', price: 60, kind: 'PART' },
      { name: 'Earth Continuity Test Labour', price: 150, kind: 'LABOUR' }
    ],
    slangMap: [
      { spoken: '4-pole MCB 950', mapped: '4-Pole 32A MCB · PART · ₹950' },
      { spoken: '2.5mm wire roll 1100', mapped: '2.5 sq.mm Copper Wire Coil · PART · ₹1,100' },
      { spoken: 'DOL starter 780', mapped: 'DOL Starter Unit · PART · ₹780' },
      { spoken: 'Panel fitting 450', mapped: 'DB Panel Testing & Labour · LABOUR · ₹450' }
    ],
    initialJobs: [
      {
        id: 'job-e1',
        token: 'VC-302',
        customerName: 'Patel Provision Store',
        phone: '+91 98250 11940',
        asset: '3-Phase Main DB Panel · Commercial',
        delivery: 'On-Site Today',
        lastVisit: '04 Nov · Busbar Tightening & Thermal Scan',
        warrantyNote: '1-year switchgear replacement warranty',
        repeatWarning: 'DB breaker tripped 14 days ago — log phase-B load imbalance',
        techId: 'tech-e1',
        status: 'Awaiting Approval',
        paymentMethod: null,
        approvedAt: null,
        transcript: '4-pole 32A MCB 950 aur 2.5mm copper wire coil 1100 likh do',
        items: [
          { id: 'e1-1', name: '4-Pole 32A MCB', price: 950, qty: 1, kind: 'PART' },
          { id: 'e1-2', name: '2.5 sq.mm Copper Wire Coil', price: 1100, qty: 1, kind: 'PART' },
          { id: 'e1-3', name: 'Panel Rewiring Labour', price: 400, qty: 1, kind: 'LABOUR' }
        ]
      },
      {
        id: 'job-e2',
        token: 'VC-303',
        customerName: 'Raghavendra Residency',
        phone: '+91 98499 61022',
        asset: '2HP Submersible Borewell Starter',
        delivery: '3:45 PM Today',
        lastVisit: '22 Aug · Overload Relay Calibration',
        warrantyNote: '6-month starter coil warranty',
        repeatWarning: null,
        techId: 'tech-e2',
        status: 'In Bay',
        paymentMethod: null,
        approvedAt: null,
        transcript: 'DOL starter unit 780 aur DB panel fitting labour 450 add karo',
        items: [
          { id: 'e2-1', name: 'DOL Starter Unit', price: 780, qty: 1, kind: 'PART' },
          { id: 'e2-2', name: 'DB Panel Testing & Labour', price: 450, qty: 1, kind: 'LABOUR' }
        ]
      }
    ],
    incomingCaller: {
      customerName: 'Sri Sai Bakery',
      phone: '+91 98480 67231',
      asset: 'Commercial Oven 32A Isolator',
      delivery: '6:00 PM Today',
      lastVisit: 'First Visit',
      warrantyNote: '6-month isolator warranty',
      repeatWarning: null,
      transcript: '32A rotary isolator 640 aur on-site visit labour 300',
      items: [
        { id: 'ec-1', name: '32A Rotary Isolator', price: 640, qty: 1, kind: 'PART' },
        { id: 'ec-2', name: 'On-Site Visit & Fitting Labour', price: 300, qty: 1, kind: 'LABOUR' }
      ]
    }
  }
];

// ============================================================================
// 2. FULL REGIONAL LANGUAGE TRANSLATIONS FOR WHATSAPP SLIP & COPY OUTPUT
// ============================================================================

const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'hi', label: 'हिन्दी (Hindi)', short: 'HI' },
  { code: 'te', label: 'తెలుగు (Telugu)', short: 'TE' },
  { code: 'ta', label: 'தமிழ் (Tamil)', short: 'TA' },
  { code: 'mr', label: 'मराठी (Marathi)', short: 'MR' }
];

const SLIP_TRANSLATIONS = {
  en: {
    heading: 'WhatsApp Approval Slip',
    greeting: 'Namaste',
    intro: 'Here is your itemized repair estimate with photo proof:',
    partsLabel: 'Spares & Parts',
    labourLabel: 'Service & Labour',
    discountLabel: 'Shop Discount',
    gstLabel: 'GST (18%)',
    totalLabel: 'Total Payable',
    approveCta: 'Simulate Customer Approval',
    paidBadge: 'Payment Settled',
    approvedBadge: 'Approved by Customer',
    reminderNote: '90-day service reminder auto-scheduled',
    upiPrompt: 'Scan or tap UPI to pay zero-fee'
  },
  hi: {
    heading: 'व्हाट्सएप स्वीकृति पर्ची',
    greeting: 'नमस्ते',
    intro: 'फोटो प्रूफ के साथ आपका विस्तृत रिपेयर बिल नीचे है:',
    partsLabel: 'स्पेयर पार्ट्स',
    labourLabel: 'सर्विस और लेबर',