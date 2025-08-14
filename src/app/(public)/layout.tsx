"use client"

import { ReactNode, useState } from "react";
import Header from "@/components/blocks/Header-Block.component";
import FooterBlock from "@/components/blocks/Footer-Block.component";
import { usePathname } from "next/navigation";
import {
    Salad,
    Earth,
    MessageCircle,
    Heart,
    Bookmark,
    MoreHorizontal,
    Star,
    Calendar,
    Eye,
    Trophy,
    Drama,
    TrendingUp,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import {
    Card,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Title {
    title: string;
    value: string;
    href: string;
}

const titles: Title[] = [
    { title: "Politique", value: "politic", href: "/politic" },
    { title: "Gastronomie", value: "gastronomy", href: "/gastronomy" },
    { title: "Culture", value: "culture", href: "/culture" },
    { title: "Sport", value: "sport", href: "/sport" },
];

const trends = [
    { tag: "#RéformeConstitutionnelle", count: "2.3k" },
    { tag: "#TchiganBénin", count: "1.8k" },
    { tag: "#FESTAC2024", count: "4.2k" },
    { tag: "#ÉcureuilsBénin", count: "3.1k" },
    { tag: "#Cotonou", count: "1.5k" }
];

const recommendedAuthors = [
    {
        name: "Kossi Agbeko",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        title: "Comment la réforme constitutionnelle va transformer le Bénin dans les prochaines années",
        date: "3 août"
    },
    {
        name: "Dr Amina Soglo",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
        title: "Les enjeux culturels du FESTAC 2024 pour la jeunesse béninoise",
        date: "il y a 4 jours"
    },
    {
        name: "Chef Akossiwa",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        title: "La gastronomie béninoise : un patrimoine à préserver et valoriser",
        date: "15 mai"
    }
];

const recommendedTopics = [
    "Politique béninoise",
    "Culture vodoun",
    "Gastronomie locale",
    "Sport national",
    "Patrimoine historique",
    "Développement économique"
];

const TrendingMenu = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    if (!isOpen) return null;

    return (
        <div className="absolute top-full left-0 w-full bg-white border-t shadow-lg z-50 lg:hidden">
            <div className="p-4">
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Tendances
                </h3>
                <div className="grid grid-cols-1 gap-2">
                    {trends.map((trend, index) => (
                        <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded cursor-pointer">
                            <span className="font-medium text-gray-800">{trend.tag}</span>
                            <span className="text-sm text-gray-500">{trend.count} articles</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default function PublicLayout({
    children,
}: {
    children: ReactNode;
}) {
    const [isTrendingOpen, setIsTrendingOpen] = useState(false);
    const pathname = usePathname()

    const hideLayoutForStory = pathname === "/new-story"

    return (
        <div className={"flex flex-col min-h-screen w-full"}>
            <Header />
            <main className="flex flex-col lg:flex-row min-h-screen">
                <div className="flex-1 lg:w-3/4 px-4 md:px-20 lg:pl-60 py-4 lg:py-10 flex-col min-h-screen flex">
                    <div className="flex w-full flex-col h-full gap-4 lg:gap-6">
                        {/* Header mobile avec menu tendances */}
                        <div className="lg:hidden relative">
                            <div className="flex items-center justify-between mb-4">
                                <h1 className="text-2xl font-bold text-gray-900">Actualités</h1>
                                <button
                                    onClick={() => setIsTrendingOpen(!isTrendingOpen)}
                                    className="flex items-center gap-2 px-3 py-2 border rounded-xs hover:bg-gray-200 transition-colors"
                                >
                                    <TrendingUp className="w-4 h-4" />
                                    <span className="text-sm font-medium">Tendances</span>
                                </button>
                            </div>
                            <TrendingMenu isOpen={isTrendingOpen} onClose={() => setIsTrendingOpen(false)} />
                        </div>

                        {/* Navigation par liens - à sa place normale */}
                       {hideLayoutForStory ?  ("") : ( <div className="w-full overflow-x-auto relative group">
                            <div className="inline-flex w-max min-w-full justify-start bg-white border-b mb-4 lg:mb-6 rounded-none p-0">
                                {titles.map((item) => {
                                    const isActive = pathname === item.href || (pathname === "/" && item.href === "/politic")
                                    return (
                                        <Link
                                            key={item.title}
                                            href={item.href}
                                            className={`flex-shrink-0 cursor-pointer flex items-center gap-2 text-sm sm:text-base hover:bg-gray-100 whitespace-nowrap px-4 py-2 rounded-none border-0 transition-all duration-200 ${
                                                isActive 
                                                    ? 'border-b-2 border-primary text-primary font-medium' 
                                                    : 'hover:bg-gray-100'
                                            }`}
                                        >
                                            <span>{item.title}</span>
                                        </Link>
                                    )
                                })}
                            </div>
                        </div>)}

                        {/* Contenu principal - slot pour les enfants */}
                        {children}
                    </div>
                </div>

             {hideLayoutForStory ? "" : (
                <div className="hidden lg:flex w-1/4 border-l bg-white flex-col min-h-screen p-6">
                    <div className="space-y-8">
                        {/* Choix du personnel */}
                        <div>
                            <h3 className="font-bold text-lg mb-4 text-gray-900">Choix du personnel</h3>
                            <div className="space-y-6">
                                {recommendedAuthors.map((author, index) => (
                                    <div key={index} className="cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                                        <div className="flex items-start gap-3">
                                            <img
                                                src={author.avatar}
                                                alt={author.name}
                                                className="w-8 h-8 rounded-full flex-shrink-0"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-gray-900 text-sm mb-1 truncate">{author.name}</p>
                                                <h4 className="font-bold text-gray-900 line-clamp-3 mb-2 leading-tight">
                                                    {author.title}
                                                </h4>
                                                <p className="text-sm text-gray-500">{author.date}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                <button className="text-green-600 hover:text-green-700 font-medium text-sm cursor-pointer">
                                    Voir la liste complète
                                </button>
                            </div>
                        </div>

                        {/* Sujets recommandés */}
                        <div>
                            <h3 className="font-bold text-lg mb-4 text-gray-900">Sujets recommandés</h3>
                            <div className="flex flex-wrap gap-2">
                                {recommendedTopics.map((topic, index) => (
                                    <button
                                        key={index}
                                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-700 transition-colors"
                                    >
                                        {topic}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Tendances - visible uniquement sur desktop */}
                        <div>
                            <h3 className="font-bold text-lg mb-4 text-gray-900 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5" />
                                Tendances
                            </h3>
                            <div className="space-y-3">
                                {trends.slice(0, 3).map((trend, index) => (
                                    <div key={index} className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                                        <p className="font-medium text-gray-800">{trend.tag}</p>
                                        <p className="text-sm text-gray-500">{trend.count} articles</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>)}

                {/* Styles CSS personnalisés pour les scrollbars */}
                <style jsx global>{`
                    .line-clamp-2 {
                        display: -webkit-box;
                        -webkit-line-clamp: 2;
                        -webkit-box-orient: vertical;
                        overflow: hidden;
                    }
                    .line-clamp-3 {
                        display: -webkit-box;
                        -webkit-line-clamp: 3;
                        -webkit-box-orient: vertical;
                        overflow: hidden;
                    }
                `}</style>
            </main>
            <FooterBlock />
        </div>
    );
}
