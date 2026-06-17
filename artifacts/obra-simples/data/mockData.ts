export interface Professional {
  id: string;
  name: string;
  profession: string;
  rating: number;
  reviewCount: number;
  distance: string;
  priceRange: string;
  verified: boolean;
  online: boolean;
  avatarColor: string;
  initials: string;
  description: string;
  specialties: string[];
  lat: number;
  lng: number;
  completedJobs: number;
  responseTime: string;
  memberSince: string;
}

export interface Post {
  id: string;
  professionalId: string;
  professionalName: string;
  profession: string;
  avatarColor: string;
  initials: string;
  description: string;
  imageGradient: [string, string];
  likes: number;
  comments: number;
  timestamp: string;
  liked: boolean;
  category: string;
}

export interface ServiceRequest {
  id: string;
  title: string;
  description: string;
  category: string;
  urgency: string;
  budget: string;
  status: string;
  proposalCount: number;
  createdAt: string;
  address: string;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  price: string;
  category: string;
  condition: string;
  location: string;
  gradientColors: [string, string];
  seller: string;
}

export interface Message {
  id: string;
  text: string;
  sender: "me" | "other";
  timestamp: string;
}

export const CATEGORIES = [
  { id: "1", name: "Eletricista", icon: "zap" as const },
  { id: "2", name: "Encanador", icon: "droplet" as const },
  { id: "3", name: "Pedreiro", icon: "tool" as const },
  { id: "4", name: "Pintor", icon: "edit-2" as const },
  { id: "5", name: "Marceneiro", icon: "box" as const },
  { id: "6", name: "Gesseiro", icon: "layers" as const },
  { id: "7", name: "Técnico AC", icon: "wind" as const },
  { id: "8", name: "Jardineiro", icon: "sun" as const },
  { id: "9", name: "Faxineiro", icon: "home" as const },
  { id: "10", name: "Mecânico", icon: "settings" as const },
  { id: "11", name: "Designer", icon: "pen-tool" as const },
  { id: "12", name: "Técnico TI", icon: "monitor" as const },
  { id: "13", name: "Entregador", icon: "package" as const },
  { id: "14", name: "Professor", icon: "book-open" as const },
];

export const PROFESSIONALS: Professional[] = [
  {
    id: "1",
    name: "Carlos Mendes",
    profession: "Eletricista",
    rating: 4.9,
    reviewCount: 127,
    distance: "0,8 km",
    priceRange: "R$ 80-150/h",
    verified: true,
    online: true,
    avatarColor: "#3B82F6",
    initials: "CM",
    description:
      "Eletricista com 12 anos de experiência. Especialista em instalações residenciais e comerciais, quadros elétricos e automação.",
    specialties: ["Instalações", "Manutenção", "Automação", "SPDA"],
    lat: -23.5505 + 0.002,
    lng: -46.6333 + 0.001,
    completedJobs: 312,
    responseTime: "~10 min",
    memberSince: "2021",
  },
  {
    id: "2",
    name: "Ana Paula Lima",
    profession: "Faxineira",
    rating: 4.8,
    reviewCount: 89,
    distance: "1,2 km",
    priceRange: "R$ 150-250/dia",
    verified: true,
    online: true,
    avatarColor: "#EC4899",
    initials: "AL",
    description:
      "Especialista em limpeza residencial e comercial, pós-obra e higienização de estofados.",
    specialties: ["Residencial", "Pós-obra", "Estofados", "Escritório"],
    lat: -23.5505 - 0.003,
    lng: -46.6333 + 0.004,
    completedJobs: 203,
    responseTime: "~15 min",
    memberSince: "2022",
  },
  {
    id: "3",
    name: "Roberto Silva",
    profession: "Encanador",
    rating: 4.7,
    reviewCount: 64,
    distance: "1,5 km",
    priceRange: "R$ 90-180/h",
    verified: true,
    online: false,
    avatarColor: "#10B981",
    initials: "RS",
    description:
      "Encanador com vasta experiência em hidráulica residencial e comercial. Emergências 24h.",
    specialties: ["Vazamentos", "Instalações", "Aquecedor", "Desentupimento"],
    lat: -23.5505 + 0.005,
    lng: -46.6333 - 0.003,
    completedJobs: 178,
    responseTime: "~20 min",
    memberSince: "2020",
  },
  {
    id: "4",
    name: "Marcos Pereira",
    profession: "Pintor",
    rating: 4.9,
    reviewCount: 156,
    distance: "2,1 km",
    priceRange: "R$ 200-400/dia",
    verified: true,
    online: true,
    avatarColor: "#F59E0B",
    initials: "MP",
    description:
      "Pintor profissional com 15 anos no mercado. Pintura interna, externa, textura e grafiato.",
    specialties: ["Pintura", "Textura", "Grafiato", "Verniz"],
    lat: -23.5505 - 0.001,
    lng: -46.6333 - 0.005,
    completedJobs: 445,
    responseTime: "~5 min",
    memberSince: "2019",
  },
  {
    id: "5",
    name: "João Fernandes",
    profession: "Marceneiro",
    rating: 4.6,
    reviewCount: 43,
    distance: "3,0 km",
    priceRange: "R$ 120-250/h",
    verified: false,
    online: true,
    avatarColor: "#8B5CF6",
    initials: "JF",
    description:
      "Marceneiro especializado em móveis planejados e sob medida para ambientes residenciais.",
    specialties: ["Planejados", "Restauração", "Móveis", "Deck"],
    lat: -23.5505 + 0.007,
    lng: -46.6333 + 0.006,
    completedJobs: 97,
    responseTime: "~30 min",
    memberSince: "2023",
  },
];

export const POSTS: Post[] = [
  {
    id: "1",
    professionalId: "4",
    professionalName: "Marcos Pereira",
    profession: "Pintor",
    avatarColor: "#F59E0B",
    initials: "MP",
    description:
      "Mais um projeto concluído! Sala completamente transformada com pintura texturizada. Cliente super satisfeito com o resultado final.",
    imageGradient: ["#D4A574", "#8B6914"],
    likes: 48,
    comments: 12,
    timestamp: "2h",
    liked: false,
    category: "Pintura",
  },
  {
    id: "2",
    professionalId: "1",
    professionalName: "Carlos Mendes",
    profession: "Eletricista",
    avatarColor: "#3B82F6",
    initials: "CM",
    description:
      "Instalação de painel solar finalizada! Economia de até 90% na conta de luz. Entre em contato para um orçamento sem compromisso.",
    imageGradient: ["#F59E0B", "#D97706"],
    likes: 72,
    comments: 21,
    timestamp: "4h",
    liked: true,
    category: "Elétrica",
  },
  {
    id: "3",
    professionalId: "5",
    professionalName: "João Fernandes",
    profession: "Marceneiro",
    avatarColor: "#8B5CF6",
    initials: "JF",
    description:
      "Closet planejado entregue! Madeira Freijó com acabamento laqueado branco. Cada centímetro aproveitado com perfeição.",
    imageGradient: ["#8B5CF6", "#6D28D9"],
    likes: 95,
    comments: 33,
    timestamp: "1d",
    liked: false,
    category: "Marcenaria",
  },
  {
    id: "4",
    professionalId: "2",
    professionalName: "Ana Paula Lima",
    profession: "Faxineira",
    avatarColor: "#EC4899",
    initials: "AL",
    description:
      "Limpeza pós-obra entregue com perfeição! Apartamento brilhando para o cliente receber os móveis. 6h de trabalho intenso.",
    imageGradient: ["#EC4899", "#BE185D"],
    likes: 31,
    comments: 8,
    timestamp: "2d",
    liked: false,
    category: "Limpeza",
  },
];

export const SERVICE_REQUESTS: ServiceRequest[] = [
  {
    id: "1",
    title: "Vazamento na cozinha",
    description:
      "Torneira da pia da cozinha com vazamento constante. Preciso de encanador urgente.",
    category: "Encanador",
    urgency: "Imediato",
    budget: "R$ 100-200",
    status: "aberto",
    proposalCount: 3,
    createdAt: "30 min atrás",
    address: "Vila Mariana, São Paulo",
  },
  {
    id: "2",
    title: "Pintura de apartamento",
    description: "Apartamento de 65m² precisa de pintura completa. Teto e paredes.",
    category: "Pintor",
    urgency: "Agendado",
    budget: "R$ 800-1500",
    status: "aberto",
    proposalCount: 7,
    createdAt: "2h atrás",
    address: "Moema, São Paulo",
  },
  {
    id: "3",
    title: "Instalação de tomadas",
    description: "Preciso instalar 5 novas tomadas no home office.",
    category: "Eletricista",
    urgency: "Agendado",
    budget: "R$ 150-300",
    status: "em andamento",
    proposalCount: 4,
    createdAt: "5h atrás",
    address: "Pinheiros, São Paulo",
  },
];

export const MARKETPLACE_ITEMS: MarketplaceItem[] = [
  {
    id: "1",
    title: "Furadeira de Impacto Bosch",
    price: "R$ 280",
    category: "Ferramentas",
    condition: "Usado",
    location: "São Paulo, SP",
    gradientColors: ["#1B4FD8", "#0D3BB5"],
    seller: "Carlos M.",
  },
  {
    id: "2",
    title: "Rolo de Fio 2,5mm 100m",
    price: "R$ 140",
    category: "Elétrico",
    condition: "Novo",
    location: "São Paulo, SP",
    gradientColors: ["#F97316", "#EA580C"],
    seller: "Distribuidora EP",
  },
  {
    id: "3",
    title: "Kit Pincéis Profissional",
    price: "R$ 85",
    category: "Pintura",
    condition: "Novo",
    location: "Guarulhos, SP",
    gradientColors: ["#10B981", "#059669"],
    seller: "Marcos P.",
  },
  {
    id: "4",
    title: "Betoneira 120L Vonder",
    price: "R$ 650",
    category: "Construção",
    condition: "Usado",
    location: "Santo André, SP",
    gradientColors: ["#8B5CF6", "#7C3AED"],
    seller: "J. Construções",
  },
  {
    id: "5",
    title: "Andaime Tubular 6m",
    price: "R$ 420",
    category: "Construção",
    condition: "Usado",
    location: "Osasco, SP",
    gradientColors: ["#EC4899", "#BE185D"],
    seller: "Pedro A.",
  },
  {
    id: "6",
    title: "Serra Circular Makita 7 1/4\"",
    price: "R$ 390",
    category: "Ferramentas",
    condition: "Usado",
    location: "São Paulo, SP",
    gradientColors: ["#F59E0B", "#D97706"],
    seller: "João F.",
  },
];

export const MOCK_MESSAGES: Record<string, Message[]> = {
  "1": [
    { id: "1", text: "Olá! Vi seu anúncio e tenho interesse no serviço.", sender: "me", timestamp: "09:00" },
    { id: "2", text: "Oi! Claro, pode me descrever o problema?", sender: "other", timestamp: "09:02" },
    { id: "3", text: "Tenho um vazamento na torneira da cozinha há 2 dias.", sender: "me", timestamp: "09:05" },
    { id: "4", text: "Entendi. Consigo atender hoje à tarde. Cobro R$ 120 a hora mais peças se necessário.", sender: "other", timestamp: "09:07" },
    { id: "5", text: "Perfeito! Pode ser às 15h?", sender: "me", timestamp: "09:10" },
    { id: "6", text: "Pode sim! Vou confirmar o endereço e chego pontualmente.", sender: "other", timestamp: "09:11" },
  ],
};
