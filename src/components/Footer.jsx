import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-primary py-8 px-6 text-center">
            <p className="font-sans text-white/60 text-sm">
                &copy; {new Date().getFullYear()} Ilse Pérez Vázquez - Fisioterapia Deportiva. Todos los derechos reservados.
            </p>
        </footer>
    );
}
