import React from 'react';
import { Dumbbell, Activity, Droplets, PenTool } from 'lucide-react';

const services = [
    {
        icon: <Dumbbell className="w-8 h-8" />,
        title: "Fisioterapia Deportiva",
        description: "Promueve cicatrización y recupera tu máximo potencial tras lesiones deportivas."
    },
    {
        icon: <Activity className="w-8 h-8" />,
        title: "Rehabilitación Post-operatoria",
        description: "Elimina rigidez y recupera movilidad después de una cirugía."
    },
    {
        icon: <Droplets className="w-8 h-8" />,
        title: "Descarga Muscular",
        description: "Alivia la tensión muscular y previene lesiones por sobrecarga."
    },
    {
        icon: <PenTool className="w-8 h-8" />, // Using PenTool as approximation for dry needling/punco
        title: "Terapia Manual / Punción Seca",
        description: "Técnicas especializadas para tratar el dolor miofascial y puntos gatillo."
    }
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-cream">
            <div className="container mx-auto px-6 text-center">
                <h2 className="font-serif text-4xl text-primary mb-16">
                    <span className="text-accent">Servicios</span> Especializados
                </h2>

                <div className="grid md:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="group p-6 hover:bg-white hover:shadow-xl active:bg-white active:scale-95 transition-all duration-300 rounded-sm">
                            <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-cream-dark text-primary group-hover:bg-accent group-hover:text-white group-active:bg-accent group-active:text-white transition-colors border border-accent/20">
                                {service.icon}
                            </div>
                            <h3 className="font-serif text-xl text-primary mb-3">{service.title}</h3>
                            <p className="font-sans text-secondary text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
