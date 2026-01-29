import React from 'react';
import heroImg from '../assets/hero_treatment.jpg';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center bg-cream pt-20 pb-24">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 space-y-6 animate-fade-in-up">
                    <h2 className="font-script text-accent text-3xl md:text-5xl">Recupérate</h2>
                    <h1 className="font-serif text-5xl md:text-7xl text-primary leading-tight">
                        y vuelve <br />
                        <span className="italic">al juego</span>
                    </h1>
                    Fisioterapia deportiva y rehabilitación funcional en Ciudad Victoria.
                    <div className="pt-4">
                        <button className="bg-accent text-white px-8 py-3 rounded-sm font-sans uppercase tracking-widest text-sm hover:bg-[#b08d65] transition-colors shadow-lg cursor-pointer">
                            Agendar Cita
                        </button>
                    </div>
                </div>

                {/* Mockup Image Area */}
                <div className="order-1 md:order-2 relative h-[50vh] md:h-[80vh] w-full overflow-hidden rounded-bl-[100px]">
                    <div className="absolute inset-0 bg-gray-200">
                        <img src={heroImg} alt="Fisioterapia" className="w-full h-full object-cover opacity-90" />
                    </div>
                </div>
            </div>
        </section>
    );
}
