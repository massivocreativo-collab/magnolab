import { NextResponse } from 'next/server'

const avatarList = [
  {
    image: '/images/home/avatar_1.jpg',
    title: 'Sarah Johnson',
  },
  {
    image: '/images/home/avatar_2.jpg',
    title: 'Olivia Miller',
  },
  {
    image: '/images/home/avatar_3.jpg',
    title: 'Sophia Roberts',
  },
  {
    image: '/images/home/avatar_4.jpg',
    title: 'Isabella Clark',
  },
]

const brandList = [
  {
    image: '/images/home/brand/brand-icon-1.svg',
    darkImg: '/images/home/brand/brand-darkicon-1.svg',
    title: 'Adobe',
  },
  {
    image: '/images/home/brand/brand-icon-2.svg',
    darkImg: '/images/home/brand/brand-darkicon-2.svg',
    title: 'Figma',
  },
  {
    image: '/images/home/brand/brand-icon-3.svg',
    darkImg: '/images/home/brand/brand-darkicon-3.svg',
    title: 'Shopify',
  },
  {
    image: '/images/home/brand/brand-icon-4.svg',
    darkImg: '/images/home/brand/brand-darkicon-4.svg',
    title: 'Dribble',
  },
  {
    image: '/images/home/brand/brand-icon-5.svg',
    darkImg: '/images/home/brand/brand-darkicon-5.svg',
    title: 'Webflow',
  },
]

const innovationList = [
  {
    image: '/images/home/innovation/brand.svg',
    title: 'Estrategia\nde IA',
    bg_color: 'bg-purple/20',
    txt_color: 'text-purple',
  },
  {
    image: '/images/home/innovation/digitalmarketing.svg',
    title: 'Marketing\nInteligente',
    bg_color: 'bg-blue/20',
    txt_color: 'text-blue',
  },
  {
    image: '/images/home/innovation/uiux.svg',
    title: 'Diseño\nUI/UX',
    bg_color: 'bg-orange/20',
    txt_color: 'text-orange',
  },
  {
    image: '/images/home/innovation/analitics.svg',
    title: 'Analítica\nPredictiva',
    bg_color: 'bg-green/20',
    txt_color: 'text-green',
  },
  {
    image: '/images/home/innovation/webdevp.svg',
    title: 'Desarrollo\nde Software',
    bg_color: 'bg-pink/20',
    txt_color: 'text-pink',
  },
]

const onlinePresenceList = [
  {
    image: '/images/home/onlinePresence/online_img_1.jpg',
    title: 'FlowBank',
    tag: ['Investigación UX', 'Diseño de Interfaz'],
    link: 'https://www.wrappixel.com/',
  },
  {
    image: '/images/home/onlinePresence/online_img_2.jpg',
    title: 'Academy.co',
    tag: ['Diseño de Producto', 'Interacción'],
    link: 'https://www.wrappixel.com/',
  },
  {
    image: '/images/home/onlinePresence/online_img_3.jpg',
    title: 'Genome',
    tag: ['Identidad de Marca', 'Investigación UX'],
    link: 'https://www.wrappixel.com/',
  },
  {
    image: '/images/home/onlinePresence/online_img_4.jpg',
    title: 'Hotto',
    tag: ['Narrativa Visual', 'Diseño Web y Móvil'],
    link: 'https://www.wrappixel.com/',
  },
]

const creativeMindList = [
  {
    image: '/images/home/creative/creative_img_1.png',
    name: 'Logan Dang',
    position: 'Desarrollador Full Stack',
    twitterLink: 'https://x.com/',
    linkedinLink: 'https://in.linkedin.com/',
  },
  {
    image: '/images/home/creative/creative_img_2.png',
    name: 'Ana Belić',
    position: 'Especialista en IA',
    twitterLink: 'https://x.com/',
    linkedinLink: 'https://in.linkedin.com/',
  },
  {
    image: '/images/home/creative/creative_img_3.png',
    name: 'Brian Hanley',
    position: 'Arquitecto de Software',
    twitterLink: 'https://x.com/',
    linkedinLink: 'https://in.linkedin.com/',
  },
  {
    image: '/images/home/creative/creative_img_4.png',
    name: 'Darko Stanković',
    position: 'Diseñador UI/UX',
    twitterLink: 'https://x.com/',
    linkedinLink: 'https://in.linkedin.com/',
  },
]

const WebResultTagList = [
  {
    image: '/images/home/result/creativity.svg',
    name: 'Creatividad',
    bg_color: 'bg-purple/20',
    txt_color: 'text-purple',
  },
  {
    image: '/images/home/result/innovation.svg',
    name: 'Innovación',
    bg_color: 'bg-blue/20',
    txt_color: 'text-blue',
  },
  {
    image: '/images/home/result/strategy.svg',
    name: 'Estrategia',
    bg_color: 'bg-orange/20',
    txt_color: 'text-orange',
  },
]

const startupPlanList = [
  {
    plan_bg_color: 'bg-pale-yellow',
    text_color: 'text-dark_black',
    descp_color: 'dark_black/60',
    border_color: 'border-dark_black/10',
    plan_name: 'Inicial',
    plan_descp: 'Para empresas que necesitan soporte de diseño y desarrollo básico.',
    plan_price: '$2500',
    icon_img: '/images/home/startupPlan/white_tick.svg',
    plan_feature: [
      'Actualizaciones cada 2 días',
      'Desarrollador Junior',
      'Optimización SEO',
      'Analíticas mensuales',
      '2x Llamadas por mes',
      'Activos libres de licencia',
    ],
  },
  {
    plan_bg_color: 'bg-purple_blue',
    text_color: 'text-white',
    descp_color: 'white/60',
    border_color: 'border-white/10',
    plan_name: 'Pro',
    plan_descp: 'Doble velocidad. Ideal para MVPs, Web Apps o problemas complejos.',
    plan_price: '$3800',
    icon_img: '/images/home/startupPlan/black_tick.svg',
    plan_feature: [
      'Actualizaciones diarias',
      'Desarrollador Senior',
      'Asesoría en IA',
      'Equipo creativo completo',
      '4x Llamadas por mes',
      'Activos libres de licencia',
    ],
  },
]

const faqList = [
  {
    faq_que: '¿Qué servicios ofrece Massivo Lab?',
    faq_ans:
      'Ofrecemos desarrollo de software a medida, integración de inteligencia artificial, diseño UI/UX, y consultoría tecnológica para startups y empresas establecidas.',
  },
  {
    faq_que: '¿Cuánto tiempo toma un proyecto típico?',
    faq_ans:
      'La duración varía según la complejidad. Un MVP puede estar listo en 4-6 semanas, mientras que soluciones empresariales completas pueden tomar 3-6 meses.',
  },
  {
    faq_que: '¿Cómo se estructura el precio?',
    faq_ans:
      'Trabajamos con modelos flexibles: precio fijo por proyecto o suscripción mensual para desarrollo continuo y mantenimiento.',
  },
  {
    faq_que: '¿Ofrecen soporte continuo después del lanzamiento?',
    faq_ans:
      'Sí, ofrecemos paquetes de mantenimiento y soporte post-lanzamiento para asegurar que tu solución siga funcionando perfectamente y se actualice según sea necesario.',
  },
  {
    faq_que: '¿Con qué frecuencia recibiré actualizaciones?',
    faq_ans:
      'Mantenemos una comunicación constante. Dependiendo del plan, recibirás actualizaciones diarias o semanales sobre el progreso de tu proyecto.',
  },
  {
    faq_que: '¿Pueden integrar IA en mi sistema actual?',
    faq_ans:
      'Absolutamente. Nos especializamos en analizar sistemas existentes e integrar soluciones de IA para automatizar procesos y mejorar la eficiencia.',
  },
]

const achievementsList = [
  {
    icon: '/images/home/achievement/framer_award.svg',
    dark_icon: '/images/home/achievement/dark_framer_award.svg',
    sub_title: 'Premios Framer',
    title:
      'Celebrados por diseño de interacción de vanguardia y experiencias de usuario fluidas.',
    year: '2024',
    url: 'https://www.framer.com/@wrap-pixel/',
  },
  {
    icon: '/images/home/achievement/dribble_award.svg',
    dark_icon: '/images/home/achievement/dribble_award.svg',
    sub_title: 'Premios Dribbble',
    title: 'Reconocidos por excelencia creativa y soluciones de diseño innovadoras.',
    year: '2023',
    url: 'https://dribbble.com/wrappixel',
  },
  {
    icon: '/images/home/achievement/awward_award.svg',
    dark_icon: '/images/home/achievement/dark_awward_award.svg',
    sub_title: 'Premios Awwwards',
    title:
      'Honrados con el Mejor Diseño Web por creatividad, usabilidad e innovación.',
    year: '2022',
    url: 'https://www.framer.com/@wrap-pixel/',
  },
]


export const GET = async () => {
  return NextResponse.json({
    avatarList,
    brandList,
    innovationList,
    onlinePresenceList,
    creativeMindList,
    WebResultTagList,
    startupPlanList,
    faqList,
    achievementsList,
  });
};
