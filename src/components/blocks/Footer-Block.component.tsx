import Link from "next/link";
import { Facebook, Twitter, Send } from "lucide-react";

export default function FooterBlock() {
    return (
        <footer className="bg-gray-50 text-gray-900 border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-2 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Left side - Logo and description */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-3">
                            <span className="text-xl font-sans text-gray-900">A P P</span>
                        </div>
                        
                        <p className="text-gray-600 text-base leading-relaxed max-w-md">
                            Plateforme officielle de participation citoyenne du Gouvernement du Bénin.
                        </p>
                    </div>

                    {/* Right side - Navigation and Social */}
                    <div className="flex flex-col sm:flex-row justify-between space-y-6 sm:space-y-0 sm:space-x-8">
                        {/* Navigation Links */}
                        <nav className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6">
                            <Link 
                                href="/about" 
                                className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                            >
                                À propos
                            </Link>
                            <Link 
                                href="/legal" 
                                className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                            >
                                Mentions légales
                            </Link>
                            <Link 
                                href="/contact" 
                                className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                            >
                                Contact
                            </Link>
                            <Link 
                                href="/privacy" 
                                className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                            >
                                Protection des données
                            </Link>
                        </nav>

                        {/* Social Media Icons */}
                        <div className="flex space-x-4">
                            <a 
                                href="#" 
                                className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a 
                                href="#" 
                                className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
                                aria-label="Twitter"
                            >
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a 
                                href="#" 
                                className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
                                aria-label="Telegram"
                            >
                                <Send className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom border and copyright */}
                <div className="mt-8 pt-6 border-t border-gray-300">
                    <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                        <p className="text-gray-500 text-sm">
                            © 2024 CES-BENIN. Tous droits réservés.
                        </p>
                        <p className="text-gray-500 text-sm">
                            Gouvernement de la République du Bénin
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}