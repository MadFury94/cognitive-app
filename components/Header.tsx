'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { usePathname } from 'next/navigation';

const serviceLinks = [
    { label: 'Dyslexia', href: '/services/dyslexia' },
    { label: 'ADHD', href: '/services/adhd' },
    { label: 'Autism Spectrum', href: '/services/autism' },
    { label: 'Speech Disorders', href: '/services/speech' },
    { label: 'Dyspraxia', href: '/services/dyspraxia' },
    { label: 'Learning Delays', href: '/services/learning-delays' },
    { label: 'ABA Therapy', href: '/services/aba' },
];

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const servicesRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();
    const isHomePage = pathname === '/';

    const logoSrc = isScrolled || mobileMenuOpen || isHomePage
        ? '/logo.png'
        : '/logo-white.png';

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
                setServicesOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Close mobile menu when navigating
    useEffect(() => {
        setMobileMenuOpen(false);
        setMobileServicesOpen(false);
    }, [pathname]);

    const navLinks = [
        { name: 'About', href: '/about' },
        { name: 'Programs', href: '/programs' },
        { name: 'Shop', href: '/shop' },
        { name: 'Stories', href: '/stories' },
        { name: 'Contact', href: '/contact' },
    ];

    const isActive = (href: string) => {
        if (href === '/') return pathname === '/';
        return pathname.startsWith(href);
    };

    const isServicesActive = pathname.startsWith('/services');

    const textColor = isScrolled || isHomePage
        ? 'text-gray-700 hover:text-brand-600'
        : 'text-white hover:text-brand-400';

    const activeColor = 'text-brand-600';

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || mobileMenuOpen
            ? 'bg-white/95 backdrop-blur-sm shadow-md border-b border-gray-200'
            : 'bg-transparent'
            }`}>
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-24">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="relative w-28 h-28 sm:w-32 sm:h-32 transition-transform group-hover:scale-105">
                            <Image
                                src={logoSrc}
                                alt="Cogniskills Logo"
                                fill
                                sizes="128px"
                                className="object-contain"
                                unoptimized
                            />
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-2">

                        {/* Services dropdown */}
                        <div ref={servicesRef} className="relative">
                            <button
                                onClick={() => setServicesOpen(!servicesOpen)}
                                className={`relative flex items-center gap-1 px-4 py-2 text-base font-semibold transition-colors ${isServicesActive ? activeColor : textColor}`}
                            >
                                Services
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                                />
                                {isServicesActive && (
                                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-600" />
                                )}
                            </button>

                            {servicesOpen && (
                                <div className="absolute top-full left-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                                    {serviceLinks.map((link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            onClick={() => setServicesOpen(false)}
                                            className={`block px-4 py-2.5 text-sm font-medium transition-colors hover:bg-brand-50 hover:text-brand-600 ${pathname === link.href ? 'text-brand-600 bg-brand-50' : 'text-gray-700'}`}
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Regular nav links */}
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`relative px-4 py-2 text-base font-semibold transition-colors ${isActive(link.href) ? activeColor : textColor}`}
                            >
                                {link.name}
                                {isActive(link.href) && (
                                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-600" />
                                )}
                            </Link>
                        ))}

                        <Link
                            href="/booking"
                            className="ml-4 px-6 py-3 text-base font-bold bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white rounded-full transition-all shadow-md hover:shadow-lg"
                        >
                            Book Assessment
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className={`lg:hidden p-2 transition-colors ${isScrolled || isHomePage ? 'text-gray-700 hover:text-brand-600' : 'text-white hover:text-brand-400'}`}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="lg:hidden border-t border-gray-200 py-4 animate-in slide-in-from-top bg-white">
                        <div className="flex flex-col space-y-1">

                            {/* Services accordion */}
                            <button
                                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                                className={`flex items-center justify-between px-4 py-3 text-base font-semibold rounded-lg transition-colors ${isServicesActive ? 'text-brand-600 bg-brand-50' : 'text-gray-700 hover:text-brand-600 hover:bg-gray-50'}`}
                            >
                                Services
                                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {mobileServicesOpen && (
                                <div className="pl-4 space-y-1">
                                    {serviceLinks.map((link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className={`block px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${pathname === link.href ? 'text-brand-600 bg-brand-50' : 'text-gray-600 hover:text-brand-600 hover:bg-gray-50'}`}
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                </div>
                            )}

                            {/* Regular links */}
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`px-4 py-3 text-base font-semibold rounded-lg transition-colors ${isActive(link.href) ? 'text-brand-600 bg-brand-50' : 'text-gray-700 hover:text-brand-600 hover:bg-gray-50'}`}
                                >
                                    {link.name}
                                </Link>
                            ))}

                            <Link
                                href="/booking"
                                onClick={() => setMobileMenuOpen(false)}
                                className="mt-4 px-6 py-3 text-base font-bold text-center bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white rounded-full"
                            >
                                Book Assessment
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
