
import { Translation } from './types';

export const translations: Record<'EN' | 'FR', Translation> = {
  EN: {
    common: {
      downloadCV: "Download CV"
    },
    intro: {
      name: "Carl-Frédéric Dubois",
      role: "Full-Stack Fintech Entrepreneur",
      scroll: "Scroll to explore"
    },
    overview: {
      title: "What I Do",
      roles: ["Web Developer", "Backend Developer", "App Developer", "Computer Vision Engineer", "AI Specialist", "Automation Expert"]
    },
    projects: {
      title: "Featured Projects",
      items: [
        {
          title: "Hoopify Inc.",
          description: "A gamified basketball training application designed to enhance skill development through interactive tracking and real-time data.",
          role: "Lead Developer & Founder",
          image: "/hoopify-logo.png",
          tech: ["Swift", "Supabase", "PostgreSQL", "AWS"],
          tasks: [
            "Architected the iOS ecosystem using Swift & SwiftUI",
            "Managed the full App Store submission process, ensuring complete iOS compliance with Apple's strict marketplace guidelines",
            "Integrated PostgreSQL with Supabase for real-time training analytics",
            "Deployed backend services on AWS and Render"
          ]
        },
        {
          title: "Olitrude",
          description: "B2B E-commerce platform for a natural beauty products brand, merging organic aesthetics with specialized corporate logistics.",
          role: "Full-Stack Developer & Creative Lead",
          image: "/olitrude-logo.png",
          tech: ["React", "B2B API", "Product Design", "Logistics"],
          tasks: [
            "Developed the responsive web storefront with React",
            "Engineered a custom B2B Freight Cost Calculator API for high-volume corporate logistics",
            "Integrated wholesale-ready order management systems",
            "Directed and produced product photography and visual presentation"
          ]
        },
        {
          title: "Machine Vision AI",
          description: "State-of-the-art motion analysis system for human performance tracking and biomechanical visualization.",
          role: "AI & Computer Vision Engineer",
          image: "/machine-vision-video.mp4",
          tech: ["Python", "YOLO", "OpenCV", "Deep Learning"],
          tasks: [
            "Trained custom YOLO models for high-accuracy object detection",
            "Implemented real-time skeletal tracking using OpenCV and OpenPose skeletons",
            "Engineered the Python-based data pipeline for live performance metrics"
          ]
        }
      ]
    },
    experience: {
      title: "Experience & Education",
      items: [
        {
          date: "Current",
          role: "Bachelor in Finance",
          company: "UQAM",
          tasks: ["Advanced financial analysis", "Strategic planning", "In-progress degree"]
        },
        {
          date: "Previous",
          role: "Studies in Entrepreneurship",
          company: "Bishop's University",
          tasks: ["Venture creation", "Business strategy", "Leadership and innovation"]
        },
        {
          date: "Graduated",
          role: "DEC in Business Administration",
          company: "Collège Jean-de-Brébeuf",
          tasks: ["Commerce and management focus", "Professional foundation"]
        },
        {
          date: "Graduated",
          role: "High School Diploma + TIC Training",
          company: "Collège Jean-de-Brébeuf",
          tasks: [
            "Advanced ICT (TIC) specialization",
            "Mastery of Microsoft Excel",
            "Mastery of Microsoft Word",
            "Mastery of Microsoft PowerPoint",
            "Technical communication and productivity tools"
          ]
        },
        {
          date: "Aug 2024 – Jan 2026",
          role: "Technological Training & Entrepreneurship",
          company: "Hoopify Inc",
          tasks: ["Gamified Basketball App", "iOS App using Swift code", "Web Dev (HTML/JS/CSS)", "Servers (Render/AWS)", "DB (PostgreSQL/Supabase/Railway)"]
        },
        {
          date: "Jan 2023 – June 2024",
          role: "Private Basketball Trainer",
          company: "Carrefour Multisports Laval",
          tasks: ["Tailored training sessions", "Video analysis for performance", "Parent & coach coordination"]
        },
        {
          date: "June 2022 – 2023",
          role: "Insurance Customer Service",
          company: "Global Excel Management",
          tasks: ["Emergency line management", "Claim opening procedures", "Telemedicine scheduling"]
        }
      ]
    },
    competencies: {
      title: "Competencies",
      categories: [
        { name: "Development", skills: ["React/Next.js", "Swift (iOS)", "Python", "Node.js", "Supabase", "AWS"] },
        { name: "AI & Vision", skills: ["Gemini/GPT-4", "Sora/Higgsfield", "Claude/Cursor", "YOLO/OpenPose", "Object Detection", "Machine Learning"] },
        { name: "Visual Creation", skills: ["Photoshop", "Illustrator", "Canva", "Premiere Pro", "After Effects", "Blender"] },
        { name: "Marketing & Ops", skills: ["SEO (AI optimized)", "Google/Meta Ads", "Social Media Strategy", "Advanced Excel", "CRM Management"] }
      ]
    }
  },
  FR: {
    common: {
      downloadCV: "Télécharger CV"
    },
    intro: {
      name: "Carl-Frédéric Dubois",
      role: "Entrepreneur Fintech Full-Stack",
      scroll: "Défilez pour explorer"
    },
    overview: {
      title: "Mon Profil",
      roles: ["Développeur Web", "Développeur Backend", "Développeur App", "Ingénieur Vision par Ordinateur", "Spécialiste IA", "Expert Automatisation"]
    },
    projects: {
      title: "Projets Phares",
      items: [
        {
          title: "Hoopify Inc.",
          description: "Application de basketball gamifiée pour l'amélioration des compétences via un suivi interactif et des données en temps réel.",
          role: "Développeur Principal & Fondateur",
          image: "/hoopify-logo.png",
          tech: ["Swift", "Supabase", "PostgreSQL", "AWS"],
          tasks: [
            "Architecture de l'écosystème iOS avec Swift & SwiftUI",
            "Gestion du processus complet de publication sur l'App Store, assurant la conformité iOS aux conditions d'Apple",
            "Intégration PostgreSQL avec Supabase pour les analyses en temps réel",
            "Déploiement des services backend sur AWS et Render"
          ]
        },
        {
          title: "Olitrude",
          description: "Plateforme e-commerce B2B pour une marque de produits de beauté naturels, alliant esthétique organique et logistique d'entreprise spécialisée.",
          role: "Développeur Full-Stack & Lead Créatif",
          image: "/olitrude-logo.png",
          tech: ["React", "API B2B", "Design Produit", "Logistique"],
          tasks: [
            "Développement de la vitrine web réactive avec React",
            "Ingénierie d'une API B2B personnalisée de calcul de frais de livraison (Freight) pour volumes industriels",
            "Intégration de systèmes de gestion de commandes adaptés au commerce de gros",
            "Direction et production de la photographie de produits et de la présentation visuelle"
          ]
        },
        {
          title: "Vision par Ordinateur IA",
          description: "Système d'analyse de mouvement de pointe pour le suivi de performance humaine et visualisation biomécanique.",
          role: "Ingénieur IA & Vision Numérique",
          image: "/machine-vision-video.mp4",
          tech: ["Python", "YOLO", "OpenCV", "Apprentissage Profond"],
          tasks: [
            "Entraînement de modèles YOLO personnalisés pour une détection haute précision",
            "Implémentation du suivi squelettique en temps réel via OpenCV et squelettes OpenPose",
            "Ingénierie du pipeline de données en Python pour les métriques de performance live"
          ]
        }
      ]
    },
    experience: {
      title: "Expérience & Études",
      items: [
        {
          date: "En cours",
          role: "Baccalauréat en Finance",
          company: "UQAM",
          tasks: ["Analyse financière avancée", "Gestion stratégique", "Diplôme en cours d'obtention"]
        },
        {
          date: "Précédent",
          role: "Études en Entrepreneuriat",
          company: "Université Bishop",
          tasks: ["Création d'entreprise", "Stratégie d'affaires", "Leadership et innovation"]
        },
        {
          date: "Diplômé",
          role: "DEC en Admin de Commerce",
          company: "Collège Jean-de-Brébeuf",
          tasks: ["Administration et commerce", "Fondements professionnels"]
        },
        {
          date: "Diplômé",
          role: "Diplôme d'études secondaires + TIC",
          company: "Collège Jean-de-Brébeuf",
          tasks: [
            "Formation spécialisée TIC",
            "Maîtrise de Microsoft Excel",
            "Maîtrise de Microsoft Word",
            "Maîtrise de Microsoft PowerPoint",
            "Productivité et outils de communication technique"
          ]
        },
        {
          date: "Août 2024 – Janv 2026",
          role: "Formation Technique & Entrepreneuriat",
          company: "Hoopify Inc",
          tasks: ["Gamified Basketball App", "Application iOS (Swift)", "Développement Web (JS/CSS)", "Hébergement (Render/AWS)", "Bases de données (PostgreSQL/Supabase)"]
        },
        {
          date: "Janv 2023 – Juin 2024",
          role: "Coach de basketball individuel",
          company: "Carrefour Multisports Laval",
          tasks: ["Séances personnalisées", "Analyse vidéo de performance", "Suivi parents et entraîneurs"]
        },
        {
          date: "Juin 2022 – 2023",
          role: "Service Client Ligne d'Urgence",
          company: "Global Excel Management",
          tasks: ["Gestion des réclamations", "Ouverture de dossiers", "Planification télémédecine"]
        }
      ]
    },
    competencies: {
      title: "Compétences",
      categories: [
        { name: "Développement", skills: ["React/Next.js", "Swift (iOS)", "Python", "Node.js", "Supabase", "AWS"] },
        { name: "IA & Vision", skills: ["Gemini/GPT-4", "Sora/Higgsfield", "Claude/Cursor", "YOLO/OpenPose", "Détection d'objets", "Apprentissage Automatique"] },
        { name: "Création Visuelle", skills: ["Photoshop", "Illustrator", "Canva", "Premiere Pro", "After Effects", "Blender"] },
        { name: "Marketing & Ops", skills: ["SEO (IA optimisé)", "Ads Google/Meta", "Stratégie Médias Sociaux", "Excel Avancé", "Gestion CRM"] }
      ]
    }
  }
};
