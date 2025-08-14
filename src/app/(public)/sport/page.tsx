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

const sportArticles: Article[] = [
    {
        id: "11",
        title: "Football béninois : les Écureuils qualifiés pour la CAN 2025",
        description: "L&apos;équipe nationale du Bénin se qualifie brillamment pour la Coupe d&apos;Afrique des Nations 2025. Une performance historique qui réjouit tout le pays...",
        author: {
            name: "Lucas Agbeko",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
            publication: "Sport Bénin"
        },
        date: "12 août",
        readTime: "6 min",
        likes: 892,
        comments: 156,
        views: 3400,
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=250&fit=crop",
        tags: ["Football", "CAN 2025", "Écureuils"]
    },
    {
        id: "12",
        title: "Athlétisme : les sprinteurs béninois brillent aux championnats d'Afrique",
        description: "Les athlètes béninois remportent 3 médailles aux championnats d&apos;Afrique d&apos;athlétisme. Une performance exceptionnelle qui place le Bénin sur la carte du sport continental...",
        author: {
            name: "Sarah Agbeko",
            avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face",
            publication: "Athlétisme Bénin"
        },
        date: "11 août",
        readTime: "4 min",
        likes: 1234,
        comments: 289,
        views: 5670,
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=250&fit=crop",
        tags: ["Athlétisme", "Championnats", "Médailles"]
    },
    {
        id: "13",
        title: "Lutte traditionnelle au Bénin : le sport roi des villages",
        description: "La lutte traditionnelle, sport ancestral du Bénin, connaît un regain de popularité. Reportage sur les combats qui rassemblent des milliers de spectateurs...",
        author: {
            name: "Amélie Agbeko",
            avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face",
            publication: "Sports Traditionnels"
        },
        date: "10 août",
        readTime: "8 min",
        likes: 456,
        comments: 78,
        views: 1890,
        image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=400&h=250&fit=crop",
        tags: ["Lutte", "Tradition", "Villages"]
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

export default function SportPage() {
    return (
        <div className="space-y-4">
            <div className="mb-4">
                <p className="text-lg text-gray-600">Toute l&apos;actualité du monde du sport</p>
            </div>
            {sportArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
            ))}
        </div>
    );
}
