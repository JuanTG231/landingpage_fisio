import React from 'react';
import { FaWhatsapp, FaInstagram, FaFacebookF, FaTiktok, FaMapMarkerAlt, FaGlobe } from 'react-icons/fa';
import logo from '../assets/logo.png';
import aboutImg from '../assets/profile.jpg';
import Sparkles from '../components/Sparkles';

export default function LinksPage() {
    const links = [
        {
            title: "WhatsApp",
            url: "https://wa.me/524441234567?text=Hola,%20quisiera%20agendar%20una%20cita.",
            icon: <FaWhatsapp className="w-6 h-6" />,
            highlight: true
        },
        {
            title: "Instagram",
            url: "https://instagram.com",
            icon: <FaInstagram className="w-6 h-6" />
        },
        {
            title: "Facebook",
            url: "https://facebook.com",
            icon: <FaFacebookF className="w-5 h-5" />
        },
        {
            title: "TikTok",
            url: "https://tiktok.com",
            icon: <FaTiktok className="w-5 h-5" />
        },
        {
            title: "Ubicación (Maps)",
            url: "https://www.google.com/maps/search/?api=1&query=23.728182,-99.145713",
            icon: <FaMapMarkerAlt className="w-5 h-5" />
        },
        {
            title: "Sitio Web Principal",
            url: "/",
            icon: <FaGlobe className="w-5 h-5" />
        }
    ];

    return (
        <div className="min-h-screen bg-cream flex flex-col items-center py-12 px-6 relative overflow-hidden">
            <Sparkles />

            {/* Header Profile */}
            <div className="flex flex-col items-center space-y-4 mb-8 animate-fade-in-up relative z-10">
                <div className="relative">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
                        <img src={aboutImg} alt="Ilse Pérez Vázquez" className="w-full h-full object-cover" />
                    </div>
                </div>

                <div className="text-center space-y-2">
                    <h1 className="font-serif text-3xl text-primary font-bold">Ilse Pérez Vázquez</h1>
                    <p className="font-sans text-secondary text-sm tracking-wide uppercase">Fisioterapia y Rehabilitación</p>
                </div>
            </div>

            {/* Info/Bio */}
            <div className="max-w-md text-center space-y-3 mb-10 font-sans text-secondary text-sm relative z-10">
                <div className="flex items-center justify-center gap-2">
                    <span className="text-accent">✨</span>
                    <p>Pasión, técnica y ayuda en cada sesión.</p>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <span className="text-accent">♥</span>
                    <p>Recupérate y vuelve al juego.</p>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <span className="text-accent">📍</span>
                    <p>Ciudad Victoria, Tamaulipas, Mx</p>
                </div>
            </div>

            {/* Links Stack */}
            <div className="w-full max-w-md space-y-4 relative z-10">
                {links.map((link, index) => (
                    <a
                        key={index}
                        href={link.url}
                        target={link.url.startsWith('/') ? '_self' : '_blank'}
                        rel="noopener noreferrer"
                        className={`
              flex items-center justify-between px-6 py-4 rounded-lg shadow-sm transition-all duration-300 transform hover:-translate-y-1
              ${link.highlight
                                ? 'bg-primary text-white hover:bg-opacity-90 hover:shadow-lg shadow-primary/20 border border-primary'
                                : 'bg-white text-primary hover:text-accent hover:border-accent border border-gray-100'
                            }
            `}
                    >
                        <div className="flex items-center gap-4">
                            <span className={`${link.highlight ? 'text-accent' : 'text-primary/80 group-hover:text-accent'}`}>
                                {link.icon}
                            </span>
                            <span className="font-sans font-medium text-base md:text-lg">{link.title}</span>
                        </div>
                        {/* Arrow icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                ))}
            </div>

            {/* Footer */}
            <footer className="mt-16 text-center relative z-10">
                <img src={logo} alt="Logo" className="h-8 mx-auto mb-4 opacity-50 grayscale" />
                <p className="text-xs text-gray-400 font-sans">© 2026 Ilse Pérez Vázquez</p>
            </footer>

        </div>
    );
}
