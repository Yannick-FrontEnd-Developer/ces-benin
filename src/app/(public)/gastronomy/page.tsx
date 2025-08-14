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

const gastronomyArticles: Article[] = [
    {
        id: "5",
        title: "Le Tchigan, plat royal du Bénin : secrets de préparation dévoilés",
        description: "Plongée dans l'univers culinaire du Tchigan, ce plat traditionnel béninois à base de poisson et de légumes. Les chefs de Cotonou partagent leurs techniques ancestrales...",
        author: {
            name: "Chef Akossiwa",
            avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face",
            publication: "Saveurs du Bénin"
        },
        date: "12 août",
        readTime: "7 min",
        likes: 445,
        comments: 67,
        views: 1560,
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=250&fit=crop",
        tags: ["Tchigan", "Cuisine traditionnelle", "Recettes"]
    },
    {
        id: "6",
        title: "Les marchés de Cotonou : temple de la gastronomie béninoise",
        description: "Découverte des marchés Dantokpa et Ganhi où se concentrent les saveurs authentiques du Bénin. Des épices aux fruits tropicaux, immersion dans la richesse culinaire...",
        author: {
            name: "Yuki Tanaka",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
            publication: "Gastronomie Africaine"
        },
        date: "11 août",
        readTime: "5 min",
        likes: 678,
        comments: 123,
        views: 2340,
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=250&fit=crop",
        tags: ["Marchés", "Cotonou", "Épices"]
    },
    {
        id: "7",
        title: "Le Sodabi, liqueur sacrée du Bénin : entre tradition et modernité",
        description: "Le Sodabi, alcool de palme traditionnel, connaît un renouveau grâce aux jeunes distillateurs. Découverte de cette boisson ancestrale qui fait la fierté du pays...",
        author: {
            name: "Pierre Agbeko",
            avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face",
            publication: "Spiritueux d'Afrique"
        },
        date: "9 août",
        readTime: "10 min",
        likes: 234,
        comments: 56,
        views: 1190,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop",
        tags: ["Sodabi", "Alcool traditionnel", "Palme"]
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

export default function GastronomiePage() {
    return (
        <div className="space-y-4">
            <div className="mb-4">
                <p className="text-lg text-gray-600">Découvrez les tendances gastronomiques du moment</p>
            </div>
            {gastronomyArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
            ))}
        </div>
    );
}
