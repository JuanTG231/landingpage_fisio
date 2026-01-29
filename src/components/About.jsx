import React from 'react';
import aboutImg from '../assets/profile.jpg';

export default function About() {
    return (
        <section id="about" className="py-20 bg-cream-dark">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative">
                        {/* Frame effect */}
                        <div className="absolute top-4 -left-4 w-full h-full border-2 border-accent/30 rounded-sm z-0"></div>
                        <img src={aboutImg} alt="Ilse Pérez Vázquez" className="relative z-10 w-full md:max-w-md mx-auto rounded-sm shadow-xl grayscale-[10%]" />
                    </div>

                    <div className="space-y-6">
                        <h2 className="font-serif text-4xl text-primary">Sobre Mí</h2>
                        <h3 className="font-sans text-lg text-secondary uppercase tracking-wide">Tu recuperación en las mejores manos</h3>

                        <div className="space-y-4 pt-4">
                            {[
                                "Licenciatura en Terapia Física - Centro de Rehabilitación y Educación Especial (2015-2019)",
                                "Diplomado en Terapia Manual - CerFACS Advanced Physical Therapy Courses (2018-2020)",
                                "Más de 7 años de experiencia profesional"
                            ].map((item, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <span className="text-accent text-xl">✦</span>
                                    <p className="font-sans text-secondary">{item}</p>
                                </div>
                            ))}
                        </div>

                        <blockquote className="font-serif italic text-xl text-primary/80 py-4 border-l-4 border-accent pl-4 my-6">
                            "Mi pasión es ayudar a las personas a vivir sin dolor"
                        </blockquote>

                        <div className="pt-4">
                            {/* Signature simulation */}
                            <p className="font-script text-4xl text-primary">Ilse Pérez Vázquez</p>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
