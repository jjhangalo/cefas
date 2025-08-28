"use client";

import {navigation} from "@/data/navigation";
import {GraduationCap, Menu, X} from "lucide-react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useCallback, useState} from "react";

export default function Example() {
    const path: string = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu: () => void = useCallback(
        () => {
            setIsMenuOpen(!isMenuOpen)
        }, [isMenuOpen]);

    return (
        <header className="bg-white shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    {/* Logotype */}
                    <div>
                        <Link href="/">
                            <GraduationCap className="h-8 w-8 text-blue-600"/>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">São Domingos</h1>
                                <p className="text-xs text-gray-600">Centro de Formação</p>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden sm:flex space-x-2">
                        {navigation.map((item, index) => (
                            <Link
                                key={index}
                                href={item.href}
                                className={`hover:text-blue-600 hover:bg-gray-200 font-medium transition-colors duration-200 px-6 py-2 rounded-lg ${item.current(
                                    path) ? "bg-gray-200 text-blue-600" : "text-gray-700"}`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <a
                            href="#"
                            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
                        >
                            Começar
                        </a>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={toggleMenu}
                        className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-colors duration-200"
                    >
                        {isMenuOpen ? <X className="h-6 w-6"/> : <Menu className="h-6 w-6"/>}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 border-t border-gray-200">
                        <nav className="flex flex-col space-y-4">
                            {navigation.map((item, index) => (
                                <Link
                                    key={index}
                                    href={item.href}
                                    className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}
