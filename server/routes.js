import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APPOINTMENTS_FILE = path.join(__dirname, 'appointments.json');

// Mock data for Ayurvedic Treatments (matching visual cards)
const treatments = [
  {
    id: 'brahmi',
    title: 'Brahmi Rejuvenation',
    subtitle: 'Cognitive & Nervous Care',
    description: 'A deeply soothing therapy utilizing Brahmi-infused oils to nourish brain cells, enhance memory, and reduce mental fatigue and stress.',
    benefits: ['Enhances cognitive function', 'Relieves chronic stress & anxiety', 'Improves sleep patterns', 'Calms the nervous system'],
    image: '/images/brahmi.png',
    duration: '60 mins',
    price: '$85'
  },
  {
    id: 'panchakarma',
    title: 'Panchakarma Detox',
    subtitle: 'Body Purification Therapy',
    description: 'A five-step detoxification process designed to cleanse the body of deep-seated toxins, restore doshic balance, and revitalize tissues.',
    benefits: ['Eliminates cellular toxins', 'Balances Vata, Pitta, & Kapha', 'Boosts immune system', 'Improves digestive fire (Agni)'],
    image: '/images/panchakarma.png',
    duration: '90 mins',
    price: '$120'
  },
  {
    id: 'ashwagandha',
    title: 'Ashwagandha Vitality',
    subtitle: 'Strength & Restorative Care',
    description: 'A nourishing muscle and tissue massage using warm Ashwagandha oils, targeting fatigue, joint pain, and boosting physical stamina.',
    benefits: ['Combats physical weakness', 'Strengthens muscles & joints', 'Reduces inflammation', 'Boosts vitality and energy levels'],
    image: '/images/ashwagandha.png',
    duration: '75 mins',
    price: '$95'
  },
  {
    id: 'shirodhara',
    title: 'Ghritha Shirodhara',
    subtitle: 'Tranquility & Sensory Care',
    description: 'A continuous stream of warm medicated ghee (Ghritha) or oils poured over the forehead, soothing the hypothalamus and sensory channels.',
    benefits: ['Relieves headaches & migraines', 'Alleviates insomnia', 'Improves sensory organ health', 'Promotes deep state of relaxation'],
    image: '/images/pond_background.png',
    duration: '60 mins',
    price: '$110'
  }
];

// Mock data for Research Papers (Sunethri is an Ayurvedic Research Center)
const researchPapers = [
  {
    id: 'paper-01',
    title: 'Clinical Efficacy of Brahmi Ghritha in Age-Related Memory Impairment',
    authors: 'Dr. S. Nair, Dr. R. Verma',
    journal: 'International Journal of Ayurvedic Research',
    year: 2025,
    abstract: 'This randomized double-blind clinical trial evaluates the impact of traditional Brahmi Ghritha formulations on mild cognitive impairment (MCI) in elderly patients over a 6-month period, demonstrating a 34% increase in memory retrieval scores.',
    tags: ['Brain Health', 'Brahmi', 'Clinical Trial']
  },
  {
    id: 'paper-02',
    title: 'Doshic Imbalances in Modern Metabolic Disorders: A Panchakarma Case Study',
    authors: 'Dr. A. Kurup',
    journal: 'Ayurveda & Integrative Medicine Quarterly',
    year: 2026,
    abstract: 'An investigation into how Virechana (purgation therapy) protocols affect lipid profiles and insulin sensitivity in patients diagnosed with metabolic syndrome, showing significant reduction in systemic inflammatory markers.',
    tags: ['Panchakarma', 'Metabolic Health', 'Detox']
  },
  {
    id: 'paper-03',
    title: 'Adaptogenic Profile of Ashwagandha (Withania somnifera) in Chronic Stress Management',
    authors: 'Dr. S. Nair, Dr. K. Patel',
    journal: 'Herbal Medicine and Phytotherapy Today',
    year: 2024,
    abstract: 'A molecular-level study examining how standardized Ashwagandha root extract reduces cortisol levels and dampens the hypothalamic-pituitary-adrenal (HPA) axis under chronic environmental stressors.',
    tags: ['Ashwagandha', 'Stress', 'Adaptogens']
  }
];

// Endpoints
router.get('/treatments', (req, res) => {
  res.json(treatments);
});

router.get('/research', (req, res) => {
  res.json(researchPapers);
});

router.post('/appointments', (req, res) => {
  const { name, email, phone, date, department, notes } = req.body;

  if (!name || !email || !phone || !date || !department) {
    return res.status(400).json({ error: 'Missing required booking fields.' });
  }

  const newAppointment = {
    id: `apt-${Date.now()}`,
    name,
    email,
    phone,
    date,
    department,
    notes: notes || '',
    createdAt: new Date().toISOString()
  };

  let savedLocally = false;
  try {
    let appointments = [];
    if (fs.existsSync(APPOINTMENTS_FILE)) {
      const fileData = fs.readFileSync(APPOINTMENTS_FILE, 'utf-8');
      appointments = JSON.parse(fileData || '[]');
    }

    appointments.push(newAppointment);
    fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(appointments, null, 2));
    savedLocally = true;
  } catch (error) {
    console.warn('Unable to persist appointment to local file (expected on stateless/read-only hosting like Vercel):', error.message);
  }

  res.status(201).json({
    success: true,
    message: 'Appointment request received successfully.',
    appointment: newAppointment,
    persisted: savedLocally
  });
});

export default router;
