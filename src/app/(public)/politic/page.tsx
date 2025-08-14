"use client"

import {
    MessageCircle,
    Heart,
    Bookmark,
    MoreHorizontal,
    Star,
    Calendar,
    Eye,
} from "lucide-react";
import {
    Card,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";

interface Article {
    id: string;
    title: string;
    description: string;
    author: {
        name: string;
        avatar: string;
        publication?: string;
    };
    date: string;
    readTime: string;
    likes: number;
    comments: number;
    views: number;
    image: string;
    tags?: string[];
}

const politicArticles: Article[] = [
    {
        id: "1",
        title: "Réforme constitutionnelle au Bénin : l'Assemblée nationale approuve les modifications",
        description: "Les députés béninois ont voté en faveur de la réforme constitutionnelle qui modernise les institutions du pays. Cette réforme vise à renforcer la démocratie et la stabilité politique...",
        author: {
            name: "Kossi Agbeko",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
            publication: "La Nation"
        },
        date: "12 août",
        readTime: "5 min",
        likes: 324,
        comments: 89,
        views: 1200,
        image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=250&fit=crop",
        tags: ["Politique", "Constitution", "Assemblée nationale"]
    },
    {
        id: "2",
        title: "Sommet de la CEDEAO à Cotonou : les chefs d'État discutent de la sécurité régionale",
        description: "Cotonou accueille le sommet extraordinaire de la CEDEAO sur la sécurité et la lutte contre le terrorisme. Les dirigeants ouest-africains se réunissent pour coordonner leurs efforts...",
        author: {
            name: "Fatou Diallo",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
            publication: "Afrique Presse"
        },
        date: "11 août",
        readTime: "8 min",
        likes: 567,
        comments: 134,
        views: 2100,
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop",
        tags: ["CEDEAO", "Sécurité", "Cotonou"]
    },
    {
        id: "3",
        title: "Budget 2025 du Bénin : 3 200 milliards FCFA pour le développement",
        description: "Le gouvernement béninois présente un budget ambitieux axé sur l'éducation, la santé et les infrastructures. Les investissements prioritaires incluent la route Cotonou-Parakou...",
        author: {
            name: "Mariam Oke",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
            publication: "L'Économiste du Bénin"
        },
        date: "10 août",
        readTime: "6 min",
        likes: 198,
        comments: 45,
        views: 890,
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop",
        tags: ["Budget", "Développement", "Infrastructures"]
    },
    {
        id: "4",
        title: "Élections municipales au Bénin : plus de 50% de participation enregistrée",
        description: "Les Béninois se sont massivement mobilisés pour les élections municipales. La Commission électorale nationale autonome annonce un taux de participation historique...",
        author: {
            name: "Abel Kossi",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
            publication: "Bénin Info"
        },
        date: "9 août",
        readTime: "4 min",
        likes: 456,
        comments: 78,
        views: 1560,
        image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=250&fit=crop",
        tags: ["Élections", "Municipales", "Participation"]
    }
];

function ArticleCard ({ article }: { article: Article }) {
    const router = useRouter()

    return (
        <Card onClick={() => router.push(`/proposition/${article.id}`)} className="rounded-none shadow-none cursor-pointer transition-shadow duration-200 border-none border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4 p-4">
            <div className="flex-1 space-y-3 min-w-0">
                {/* Infos de l'auteur */}
                <div className="flex items-center gap-2 flex-wrap">
                    <img
                        src={article.author.avatar}
                        alt={article.author.name}
                        className="w-6 h-6 rounded-full flex-shrink-0"
                    />
                    <span className="text-sm sm:text-base text-gray-600 truncate">{article.author.name}</span>
                    {article.author.publication && (
                        <>
                            <span className="text-gray-400 hidden sm:inline">dans</span>
                            <span className="text-sm sm:text-base font-medium text-gray-800 truncate">{article.author.publication}</span>
                        </>
                    )}
                </div>

                {/* Title and description */}
                <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 line-clamp-2 leading-tight">
                        {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base line-clamp-3 leading-relaxed">
                        {article.description}
                    </p>
                </div>

                {/* Tags */}
                {article.tags && (
                    <div className="flex gap-1 flex-wrap">
                        {article.tags.map((tag, index) => (
                            <span key={index} className="text-xs sm:text-sm px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                {/* Metadata */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-gray-200">
                    <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500 flex-wrap">
                        <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <span>{article.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            <span>{article.readTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            <span>{article.views}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 justify-between sm:justify-end">
                        {/* Actions */}
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1 text-xs sm:text-sm text-gray-500">
                                <MessageCircle className="w-4 h-4" />
                                <span>{article.comments}</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs sm:text-sm text-gray-500">
                                <Heart className="w-4 h-4" />
                                <span>{article.likes}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Bookmark className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-pointer" />
                            <MoreHorizontal className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-pointer" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Image - responsive et optimisée */}
            <div className="w-full h-48 sm:w-40 sm:h-32 flex-shrink-0 order-first sm:order-last">
                <img
                    src={article.image}
                    alt=""
                    className="w-full h-full object-cover rounded-xs"
                    loading="lazy"
                />
            </div>
        </div>
    </Card>
    )
};

export default function PolitiquePage() {
    return (
        <div className="space-y-4">
            <div className="mb-4">
                <p className="text-lg text-gray-600">Les dernières nouvelles du monde politique</p>
            </div>
            {politicArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
            ))}
        </div>
    );
}
