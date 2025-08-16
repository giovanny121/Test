// Mock data for Step Up Skills SARL
export const mockData = {
  company: {
    name: "Step Up Skills SARL",
    tagline: "Excellence en Électricité • Formation • Services Techniques",
    description: "Société spécialisée dans le domaine électrique, avec une expertise particulière dans les prestations des services ainsi que la formation professionnelle des ingénieurs et techniciens qui interviennent sur les réseaux électriques.",
    mission: "Assurer des prestations techniques fiables et de haute précision tout en garantissant la sécurité, la conformité et la performance du personnel ainsi que de leurs installations électriques.",
    vision: "Faire de Step Up Skills SARL un acteur de référence dans le domaine de l'électricité et un leader reconnu en Afrique pour ses services électriques fiables, durables.",
    registrationInfo: {
      rccm: "CD/KIN/RCCM/16-B-8914",
      idNat: "01-F4300-N09045C",
      type: "Entreprise privée"
    }
  },
  services: [
    {
      id: 1,
      title: "Services & Tests",
      icon: "Zap",
      description: "Prestations de services techniques dans les domaines de l'électricité, de l'énergie et de l'industrie en général.",
      features: [
        "Jonction et terminaison des câbles MT & HT",
        "Pré-localisation et localisation des défauts des câbles",
        "Tests de diagnostic",
        "Traçages et identification des câbles",
        "Tests de transformateurs",
        "Certification d'installations électriques"
      ]
    },
    {
      id: 2,
      title: "Formation Professionnelle",
      icon: "GraduationCap",
      description: "Formation spécialisée des ingénieurs et techniciens dans le domaine du réseau électrique.",
      features: [
        "Règlement et normes d'exploitation du système électrique",
        "Électricité, santé & sécurité (premiers soins)",
        "Jonction et terminaison des câbles",
        "Travaux en hauteurs",
        "Formation continue des techniciens",
        "Certification professionnelle"
      ]
    },
    {
      id: 3,
      title: "Vente d'Équipements",
      icon: "Settings",
      description: "Commercialisation d'équipements électriques et électromécaniques ainsi que des matériels de sécurité.",
      features: [
        "Équipements électriques BT, MT et HT",
        "Matériels électromécaniques",
        "Systèmes de sécurité",
        "Matériels de gestion des réseaux",
        "Compteurs à prépaiement",
        "Solutions performantes sur mesure"
      ]
    }
  ],
  differentiators: [
    {
      number: "01",
      title: "Solide Expérience",
      description: "Une solide expérience dans le domaine d'électricité"
    },
    {
      number: "02", 
      title: "Culture de Qualité",
      description: "Une culture de la qualité, de la sécurité et de l'excellence technique"
    },
    {
      number: "03",
      title: "Adaptabilité",
      description: "Une forte capacité d'adaptation aux demandes spécifiques"
    }
  ],
  clients: [
    {
      name: "SNEL",
      type: "Service National d'Électricité",
      services: [
        "Prélocalisation et localisation des défauts des câbles",
        "Règlements et normes d'exploitation du système électrique",
        "Travaux en hauteurs",
        "Sécurisation des compteurs à prépaiement"
      ]
    },
    {
      name: "Kibali Gold Mine",
      type: "Exploitation minière",
      services: [
        "Règlements et normes d'exploitation du système électrique",
        "Électricité, santé & sécurité",
        "Jonction, terminaison & marquages des câbles"
      ]
    },
    {
      name: "Ministère de l'Énergie",
      type: "Gouvernement",
      services: ["Agrément comme prestataire de services"]
    },
    {
      name: "SOCODICE",
      type: "Partenaire commercial",
      services: [
        "Analyse de la demande énergétique résidentielle",
        "Sondage sur les capacités et besoins électriques PME"
      ]
    }
  ],
  contact: {
    email: "services@suskillscompany.com",
    phones: ["+243 84 470 0551", "+243 82 518 6688"],
    address: "Block E03, Camps Laurent Désiré Kabila. Q:CPA-Commune de Mont Ngafula, Kinshasa – République Démocratique du Congo",
    website: "www.suskills.com",
    social: {
      whatsapp: ["+243 84 470 0551", "+243 82 518 6688"],
      facebook: "Step Up Skills"
    }
  },
  testimonials: [
    {
      id: 1,
      name: "SNEL - Service National d'Électricité",
      role: "Client institutionnel",
      text: "Step Up Skills a démontré une expertise remarquable dans nos projets de formation et de maintenance des câbles électriques. Leur professionnalisme et leur respect des normes sont exemplaires.",
      rating: 5
    },
    {
      id: 2,
      name: "Kibali Gold Mine",
      role: "Secteur minier",
      text: "Les formations dispensées par Step Up Skills ont considérablement amélioré la sécurité et les compétences de nos équipes techniques. Un partenaire de confiance.",
      rating: 5
    },
    {
      id: 3,
      name: "Ministère de l'Énergie",
      role: "Partenaire gouvernemental",
      text: "Step Up Skills bénéficie de notre agrément en tant que prestataire de services qualifié dans le secteur électrique. Leur expertise est reconnue au niveau national.",
      rating: 5
    }
  ]
};