import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { FaInstagram, FaFacebookF, FaTiktok, FaWhatsapp } from 'react-icons/fa';
import logo from '../assets/logo.png';

export default function Locations() {
    return (
        <section id="contact" className="py-20 bg-cream-dark">
            <div className="container mx-auto px-6">
                <h2 className="font-serif text-4xl text-primary text-center mb-16">
                    Ubicación y <span className="text-secondary font-light">Contacto</span>
                </h2>

                <div className="grid md:grid-cols-2 gap-8 items-start">

                    {/* Map Embed */}
                    <div className="bg-white p-2 rounded-sm shadow-sm h-[400px] border border-gray-200 overflow-hidden">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1826.2690661010938!2d-99.14571334610699!3d23.728182247114827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses-419!2smx!4v1769668699005!5m2!1ses-419!2smx"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Mapa de Ubicación"
                        ></iframe>
                    </div>

                    {/* Contact Info */}
                    <div className="bg-white p-6 md:p-12 rounded-sm shadow-sm h-auto md:h-[400px] flex flex-col justify-center space-y-8">
                        <div className="text-center mb-6">
                            <img src={logo} alt="Logo" className="h-16 mx-auto mb-4 object-contain opacity-80" />
                            <p className="font-sans text-secondary italic">"Tu recuperación es mi prioridad"</p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 justify-center md:justify-start">
                                <MapPin className="text-accent w-6 h-6 flex-shrink-0" />
                                <p className="font-sans text-primary text-sm md:text-base">Ciudad Victoria, Tamaulipas, Mx</p>
                            </div>
                            <div className="flex items-center gap-4 justify-center md:justify-start">
                                <Phone className="text-accent w-6 h-6 flex-shrink-0" />
                                <p className="font-sans text-primary text-sm md:text-base">+52 444 123 4567</p>
                            </div>
                            <div className="flex items-center gap-4 justify-center md:justify-start">
                                <Mail className="text-accent w-6 h-6 flex-shrink-0" />
                                <p className="font-sans text-primary text-sm md:text-base break-all">contacto@ilsefisioterapia.com</p>
                            </div>
                        </div>

                        <div className="pt-8 flex justify-center gap-6">
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-colors"><FaInstagram className="w-6 h-6" /></a>
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-colors"><FaFacebookF className="w-5 h-5" /></a>
                            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-colors"><FaTiktok className="w-5 h-5" /></a>
                            <a href="https://wa.me/524441234567" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-colors"><FaWhatsapp className="w-6 h-6" /></a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
