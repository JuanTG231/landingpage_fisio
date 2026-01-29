import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import SessionProcess from '../components/SessionProcess';
import Locations from '../components/Locations';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

export default function LandingPage() {
    return (
        <div className="font-sans text-primary bg-cream min-h-screen">
            <Navbar />
            <Hero />
            <About />
            <Services />
            <SessionProcess />
            <Locations />
            <Footer />
            <WhatsAppButton />
        </div>
    );
}
