import { NextResponse } from "next/server";

const headerData = [
    { label: 'Nosotros', href: '/#aboutus' },
    { label: 'Servicios', href: '/#services' },
    { label: 'Trabajo', href: '/#work' },
    { label: 'Equipo', href: '/#team' },
    { label: 'Precios', href: '/#pricing' },
    { label: 'Premios', href: '/#awards' },
    { label: 'Contacto', href: '/contact' },
];

const footerData = {
    brand: {
        name: "Massivo Lab",
        tagline: "Empoderando empresas con soluciones innovadoras. Creemos algo increíble juntos.",
        socialLinks: [
            {
                icon: "/images/home/footerSocialIcon/twitter.svg",
                dark_icon: "/images/home/footerSocialIcon/twitter_dark.svg",
                link: "https://twitter.com"
            },
            {
                icon: "/images/home/footerSocialIcon/linkedin.svg",
                dark_icon: "/images/home/footerSocialIcon/linkedin_dark.svg",
                link: "https://linkedin.com/in"
            },
            {
                icon: "/images/home/footerSocialIcon/dribble.svg",
                dark_icon: "/images/home/footerSocialIcon/dribble_dark.svg",
                link: "https://dribbble.com"
            },
            {
                icon: "/images/home/footerSocialIcon/instagram.svg",
                dark_icon: "/images/home/footerSocialIcon/instagram_dark.svg",
                link: "https://instagram.com"
            }
        ]
    },
    sitemap: {
        name: "Mapa del sitio",
        links: [
            { name: "Contacto", url: "/contact" },
            { name: "Nosotros", url: "/#aboutus" },
            { name: "Trabajo", url: "/#work" },
            { name: "Servicios", url: "/#services" },
            { name: "Precios", url: "/#pricing" }
        ]
    },
    otherPages: {
        name: "Otras Páginas",
        links: [
            { name: "Error 404", url: "/not-found" },
            { name: "Términos y Condiciones", url: "/terms-and-conditions" },
            { name: "Política de Privacidad", url: "/privacy-policy" },
            { name: "Documentación", url: "/documentation" }
        ]
    },
    contactDetails: {
        name: "Detalles de Contacto",
        address: "81 Rivington Street London EC2A 3AY",
        email: "hello@massivolab.agency",
        phone: "0105 192 3556"
    },
    copyright: "©2025 Massivo Lab. Todos los derechos reservados"
};

export const GET = async () => {
    return NextResponse.json({
        headerData,
        footerData
    });
};