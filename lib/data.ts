export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  education: string[];
  certifications: string[];
  languages: string[];
  bio: string;
  image: string;
};

export type Service = {
  title: string;
  description: string;
  icon: string;
};

export type Equipment = {
  name: string;
  manufacturer: string;
  description: string;
  purpose: string;
  features: string[];
  image: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
  image: string;
};

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export const doctors: Doctor[] = [
  {
    id: 'dr-elena-volkova',
    name: 'Dr. Elena Volkova',
    specialty: 'Cardiology',
    experience: 18,
    education: [
      'MD, Sechenov First Moscow State Medical University',
      'Cardiology Fellowship, Charité — Universitätsmedizin Berlin',
    ],
    certifications: [
      'European Society of Cardiology (ESC)',
      'Fellow of the American College of Cardiology (FACC)',
    ],
    languages: ['English', 'Russian', 'German'],
    bio: 'Dr. Volkova leads our cardiology unit with nearly two decades of experience in interventional cardiology and preventive heart care. She has contributed to over 40 peer-reviewed publications and is known for a calm, thorough approach that puts patients at ease.',
    image:
      'https://images.pexels.com/photos/15962798/pexels-photo-15962798.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'dr-marcus-reid',
    name: 'Dr. Marcus Reid',
    specialty: 'Neurology',
    experience: 22,
    education: [
      'MD, University of Edinburgh Medical School',
      'Neurology Residency, Mayo Clinic, Rochester',
    ],
    certifications: [
      'American Board of Psychiatry and Neurology (ABPN)',
      'European Academy of Neurology (EAN)',
    ],
    languages: ['English', 'French'],
    bio: 'Dr. Reid specializes in the diagnosis and management of complex neurological conditions, from migraine disorders to neurodegenerative disease. His research on early-stage multiple sclerosis has shaped clinical protocols across three continents.',
    image:
      'https://images.pexels.com/photos/8460094/pexels-photo-8460094.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'dr-sophia-laurent',
    name: 'Dr. Sophia Laurent',
    specialty: 'Dermatology',
    experience: 12,
    education: [
      'MD, Sorbonne Université, Paris',
      'Dermatology Residency, Hôpital Saint-Louis',
    ],
    certifications: [
      'European Board of Dermatology (EBD)',
      'International Society of Dermatology',
    ],
    languages: ['English', 'French', 'Spanish', 'Italian'],
    bio: 'Dr. Laurent brings a refined aesthetic sensibility to medical and cosmetic dermatology. She is passionate about early skin-cancer detection and has pioneered a teledermatology triage program adopted by partner clinics across Europe.',
    image:
      'https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'dr-james-okoro',
    name: 'Dr. James Okoro',
    specialty: 'Orthopedics',
    experience: 15,
    education: [
      'MD, University of Cape Town',
      'Sports Medicine Fellowship, Karolinska Institutet',
    ],
    certifications: [
      'International Society of Orthopaedic Surgery (SICOT)',
      'Fellow of the Royal College of Surgeons (FRCS)',
    ],
    languages: ['English', 'Swahili', 'Afrikaans'],
    bio: 'Dr. Okoro is an orthopedic surgeon focused on minimally invasive joint preservation and sports injury recovery. He has served as team physician for national athletics squads and brings a performance-driven mindset to every patient.',
    image:
      'https://images.pexels.com/photos/18788957/pexels-photo-18788957.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'dr-nadia-petrova',
    name: 'Dr. Nadia Petrova',
    specialty: 'Pediatrics',
    experience: 14,
    education: [
      'MD, St. Petersburg State Medical University',
      'Pediatric Residency, Great Ormond Street Hospital, London',
    ],
    certifications: [
      'Royal College of Paediatrics and Child Health (RCPCH)',
      'European Board of Paediatrics',
    ],
    languages: ['English', 'Russian', 'Italian'],
    bio: 'Dr. Petrova is devoted to the health and development of children from infancy through adolescence. Parents value her gentle manner and her commitment to clear, collaborative communication at every visit.',
    image:
      'https://images.pexels.com/photos/28516280/pexels-photo-28516280.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'dr-daniel-cho',
    name: 'Dr. Daniel Cho',
    specialty: 'Radiology',
    experience: 19,
    education: [
      'MD, Seoul National University College of Medicine',
      'Diagnostic Radiology Fellowship, Johns Hopkins Hospital',
    ],
    certifications: [
      'European Board of Radiology (EBR)',
      'Society for Imaging Informatics in Medicine (SIIM)',
    ],
    languages: ['English', 'Korean', 'Japanese'],
    bio: 'Dr. Cho oversees our imaging department, ensuring every scan meets the highest standard of diagnostic precision. He is an advocate for AI-assisted radiology and has helped integrate decision-support tools into our reporting workflow.',
    image:
      'https://images.pexels.com/photos/32160037/pexels-photo-32160037.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'dr-amelia-santos',
    name: 'Dr. Amelia Santos',
    specialty: 'Internal Medicine',
    experience: 16,
    education: [
      'MD, University of Lisbon Faculty of Medicine',
      'Internal Medicine Residency, University Hospital Zurich',
    ],
    certifications: [
      'European Federation of Internal Medicine (EFIM)',
      'Swiss Society of General Internal Medicine',
    ],
    languages: ['English', 'Portuguese', 'Spanish', 'German'],
    bio: 'Dr. Santos is a trusted diagnostician who treats the whole patient, not just the symptom. She coordinates complex, multi-system care and is widely respected for her meticulous follow-up and preventive focus.',
    image:
      'https://images.pexels.com/photos/28755708/pexels-photo-28755708.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'dr-victor-hartmann',
    name: 'Dr. Victor Hartmann',
    specialty: 'Orthopedics',
    experience: 25,
    education: [
      'MD, Heidelberg University',
      'Joint Replacement Fellowship, Cleveland Clinic',
    ],
    certifications: [
      'German Society for Orthopaedics and Trauma (DGOU)',
      'International Society of Orthopaedic Surgery (SICOT)',
    ],
    languages: ['English', 'German', 'Dutch'],
    bio: 'With a quarter-century in orthopedic surgery, Dr. Hartmann is one of Europe’s most experienced hip and knee replacement specialists. He has personally restored mobility for over 6,000 patients and mentors the next generation of surgeons.',
    image:
      'https://images.pexels.com/photos/32254658/pexels-photo-32254658.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const services: Service[] = [
  {
    title: 'Cardiology',
    description:
      'Comprehensive heart care from preventive screenings to advanced interventional procedures, delivered by a multidisciplinary cardiology team.',
    icon: 'HeartPulse',
  },
  {
    title: 'Neurology',
    description:
      'Precise diagnosis and long-term management of neurological conditions using the latest imaging and neurophysiology technology.',
    icon: 'Brain',
  },
  {
    title: 'Orthopedics',
    description:
      'Minimally invasive joint surgery, sports medicine, and rehabilitation programs tailored to restore mobility and quality of life.',
    icon: 'Bone',
  },
  {
    title: 'Dermatology',
    description:
      'Medical and cosmetic dermatology, including advanced skin-cancer screening and personalized treatment plans for every skin type.',
    icon: 'Sparkles',
  },
  {
    title: 'Pediatrics',
    description:
      'Compassionate care for children and adolescents, from routine wellness checks to specialized pediatric diagnostics.',
    icon: 'Baby',
  },
  {
    title: 'Diagnostic Imaging',
    description:
      'A full suite of imaging services — MRI, CT, ultrasound, and digital X-ray — interpreted by fellowship-trained radiologists.',
    icon: 'ScanLine',
  },
];

export const equipment: Equipment[] = [
  {
    name: '3T MRI Scanner',
    manufacturer: 'Siemens Healthineers',
    description:
      'Our 3-Tesla magnetic resonance imaging scanner delivers exceptionally detailed soft-tissue visualization with a wide-bore design built for patient comfort.',
    purpose:
      'High-resolution imaging of the brain, spine, joints, and abdominal organs without ionizing radiation.',
    features: [
      '3 Tesla field strength for clinical-grade clarity',
      'Wide 70 cm bore to reduce claustrophobia',
      'SilentScan technology for quieter exams',
      'AI-assisted image reconstruction',
    ],
    image:
      'https://images.pexels.com/photos/13176356/pexels-photo-13176356.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Dual-Source CT Scanner',
    manufacturer: 'GE HealthCare',
    description:
      'A dual-source computed tomography system that captures high-quality images at ultra-low radiation dose, even for patients with elevated heart rates.',
    purpose:
      'Rapid, precise imaging of the chest, abdomen, and vascular system, including cardiac CT angiography.',
    features: [
      'Sub-100ms temporal resolution',
      'Up to 80% lower radiation dose',
      'Whole-organ coverage in a single breath-hold',
      'Spectral imaging for tissue characterization',
    ],
    image:
      'https://images.pexels.com/photos/7089024/pexels-photo-7089024.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Digital X-Ray System',
    manufacturer: 'Philips Healthcare',
    description:
      'A fully digital radiography suite that produces instant, high-fidelity images while minimizing radiation exposure through intelligent dose management.',
    purpose:
      'Fast, reliable imaging for fractures, chest conditions, and routine diagnostic screening.',
    features: [
      'Wireless flat-panel detector',
      'Automated dose modulation',
      'Bedside and standing positions',
      'Cloud-integrated image archive',
    ],
    image:
      'https://images.pexels.com/photos/10972100/pexels-photo-10972100.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Premium Ultrasound System',
    manufacturer: 'Samsung Medison',
    description:
      'A versatile ultrasound platform with advanced elastography and 3D/4D imaging, offering safe, radiation-free diagnostics across many specialties.',
    purpose:
      'Abdominal, obstetric, vascular, and musculoskeletal examinations, plus guided procedures.',
    features: [
      'High-frequency linear and convex probes',
      'Real-time elastography',
      '3D/4D volumetric imaging',
      'Portable cart for bedside use',
    ],
    image:
      'https://images.pexels.com/photos/7108402/pexels-photo-7108402.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Endoscopy System',
    manufacturer: 'Olympus Medical',
    description:
      'A high-definition endoscopy stack with narrow-band imaging for the early detection of lesions throughout the gastrointestinal tract.',
    purpose:
      'Diagnostic and therapeutic gastroscopy, colonoscopy, and bronchoscopy with enhanced visualization.',
    features: [
      '4K high-definition optics',
      'Narrow-band imaging (NBI) for early lesion detection',
      'Integrated scope reprocessing',
      'Carbon dioxide insufflation for comfort',
    ],
    image:
      'https://images.pexels.com/photos/17092745/pexels-photo-17092745.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Automated Laboratory Analyzer',
    manufacturer: 'Roche Diagnostics',
    description:
      'A fully automated clinical chemistry and immunoassay platform that delivers rapid, reproducible results around the clock.',
    purpose:
      'Blood panels, metabolic markers, hormone assays, and infectious-disease screening with same-day turnaround.',
    features: [
      'Up to 1,200 tests per hour',
      'Continuous random-access sampling',
      'Pre-analytical automation integration',
      'ISO 15189 accredited workflows',
    ],
    image:
      'https://images.pexels.com/photos/8533045/pexels-photo-8533045.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Jonathan Mercer',
    role: 'Cardiology patient',
    quote:
      'From the first consultation to my follow-up, every detail felt considered. Dr. Volkova explained my options with patience and I never once felt rushed. The level of care here is genuinely exceptional.',
    rating: 5,
    image:
      'https://images.pexels.com/photos/11579595/pexels-photo-11579595.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Amara Diallo',
    role: 'Dermatology patient',
    quote:
      'Booking was effortless and the clinic itself feels more like a boutique hotel than a hospital. Dr. Laurent caught something two other clinics missed. I would not go anywhere else now.',
    rating: 5,
    image:
      'https://images.pexels.com/photos/16869444/pexels-photo-16869444.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Thomas Lindqvist',
    role: 'Orthopedics patient',
    quote:
      'After my knee replacement with Dr. Hartmann I was walking comfortably within two weeks. The rehabilitation plan was clear, the staff was attentive, and the results exceeded every expectation.',
    rating: 5,
    image:
      'https://images.pexels.com/photos/16160801/pexels-photo-16160801.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const stats: Stat[] = [
  { value: 28, suffix: '+', label: 'Years of excellence' },
  { value: 60, suffix: '+', label: 'Specialist physicians' },
  { value: 120, suffix: 'K', label: 'Patients cared for' },
  { value: 99, suffix: '%', label: 'Patient satisfaction' },
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: 'Do I need a referral to book an appointment?',
    answer:
      'No. You are welcome to book directly with any of our specialists through the appointment page, by phone, or by email. If you have recent test results or imaging, please bring them to your first visit.',
  },
  {
    question: 'What should I bring to my first appointment?',
    answer:
      'Please bring a valid photo ID, your insurance card if applicable, a list of current medications, and any relevant medical records or recent imaging. Arriving 15 minutes early helps us complete check-in smoothly.',
  },
  {
    question: 'Do you offer same-day or urgent appointments?',
    answer:
      'Yes. We reserve daily slots for urgent but non-life-threatening concerns. For medical emergencies, always call your local emergency number first, then notify us so we can coordinate your ongoing care.',
  },
  {
    question: 'Which languages do your staff and physicians speak?',
    answer:
      'Our team collectively speaks over a dozen languages, including English, French, German, Russian, Spanish, Portuguese, and more. Let us know your preference when booking and we will match you with the right physician.',
  },
  {
    question: 'Is the clinic accessible for patients with mobility needs?',
    answer:
      'Absolutely. Our facility is fully wheelchair accessible, with reserved parking, elevators, accessible examination rooms, and trained staff ready to assist throughout your visit.',
  },
  {
    question: 'How do I access my test results?',
    answer:
      'Results are released to your secure patient portal as soon as they are reviewed by your physician. You will receive a notification, and your doctor will follow up to discuss the findings and next steps.',
  },
];

export const clinicInfo = {
  name: 'Nikita Usov Medical Clinic',
  phone: '+41 44 555 0190',
  email: 'care@nikitausov-clinic.com',
  emergency: '+41 44 555 0199',
  address: 'Bahnhofstrasse 42, 8001 Zurich, Switzerland',
  hours: [
    { day: 'Monday – Friday', time: '7:30 — 20:00' },
    { day: 'Saturday', time: '8:30 — 16:00' },
    { day: 'Sunday & Holidays', time: 'Emergency only' },
  ],
  social: [
    { label: 'Twitter', icon: 'Twitter', href: '#' },
    { label: 'LinkedIn', icon: 'Linkedin', href: '#' },
    { label: 'Instagram', icon: 'Instagram', href: '#' },
    { label: 'Facebook', icon: 'Facebook', href: '#' },
  ],
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Doctors', href: '/doctors' },
  { label: 'Book Appointment', href: '/book' },
  { label: 'Equipment', href: '/equipment' },
  { label: 'Contact', href: '/contact' },
];
