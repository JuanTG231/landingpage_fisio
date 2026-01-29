import React from 'react';
import { ClipboardList, PlusCircle, Accessibility } from 'lucide-react';
import sessionImg from '../assets/session_real.jpg';

const steps = [
    {
        icon: <ClipboardList className="w-8 h-8" />,
        title: "Valoración",
        description: "Diagnóstico inicial detallado para entender la raíz de tu lesión."
    },
    {
        icon: <PlusCircle className="w-8 h-8" />,
        title: "Tratamiento",
        description: "Aplicación de técnicas manuales y ejercicios personalizados."
    },
    {
        icon: <Accessibility className="w-8 h-8" />, // Approximation for stretching/movement
        title: "Seguimiento",
        description: "Ejercicios para casa y plan progresivo para evitar recaídas."
    }
];

export default function SessionProcess() {
    return (
        <section id="process" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    <div className="space-y-12">
                        <h2 className="font-serif text-4xl text-primary mb-8 border-b border-gray-100 pb-4 inline-block">
                            ¿Cómo es <span className="font-bold">una sesión?</span>
                        </h2>
                        <p className="font-sans text-secondary mb-8">
                            Paso a paso, mi objetivo es que comprendas tu lesión y trabajemos en equipo para tu recuperación.
                        </p>

                        <div className="space-y-8">
                            {steps.map((step, index) => (
                                <div key={index} className="flex items-center gap-6 group cursor-default">
                                    <div className="flex-shrink-0 w-16 h-16 rounded-full border-2 border-cream-dark flex items-center justify-center text-accent group-hover:border-accent group-hover:bg-accent group-hover:text-white group-active:border-accent group-active:bg-accent group-active:text-white transition-all duration-300">
                                        {step.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-serif text-xl text-primary">{step.title}</h3>
                                        <p className="font-sans text-secondary text-sm">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative h-[400px] md:h-[600px] rounded-lg overflow-hidden shadow-2xl">
                        <img src={sessionImg} alt="Sesión de Fisioterapia" className="w-full h-full object-cover" />
                    </div>

                </div>
            </div>
        </section>
    );
}
