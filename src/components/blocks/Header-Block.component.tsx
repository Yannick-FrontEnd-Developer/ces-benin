"use client"

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { AlignJustify, LogOut, MailWarning, NotebookPen, Search, CircleUserRound } from "lucide-react";
import { Input } from "../ui/input";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import {
  Copy,
  CornerUpLeft,
  CornerUpRight,
  Link as LinkIcon,
  Trash2,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import Link from "next/link";
import {usePathname} from "next/navigation";

const menuData = [
  [
    {
      label: "Partager le lien",
      icon: LinkIcon,
    },
    {
      label: "Dupliquer",
      icon: Copy,
    },
    {
      label: "Déplacer vers",
      icon: CornerUpRight,
    },
    {
      label: "Mettre à la corbeille",
      icon: Trash2,
    },
    {
      label: "Annuler",
      icon: CornerUpLeft,
    },
  ],
  [
    {
      label: "Mon profil",
      icon: CircleUserRound,
    },
    {
      label: "Déconnexion",
      icon: LogOut,
    },
  ],
];

export default function Header() {
    const pathname = usePathname();
    const router = useRouter()
  const [isConnected, setIsConnected] = useState<boolean>(true);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const handleConnectedToggle = () => {
    setIsConnected(!isConnected);
  };

function handleMenuItemClick(label: string) {
    if(label === "Déconnexion") {
      handleConnectedToggle()
      router.push("/home")
    }
    if(label === "Écrire") {
      router.push("/new-story")
    }
    setIsMenuOpen(false)
  }

  const hideCreateFonctionnality = pathname === "/new-story"


  return (
    <>
         <div className="w-full h-1 bg-gradient-to-r from-green-600 via-yellow-500 to-red-600"></div>
        <div className="sticky z-10 top-0 bg-white flex h-16 border-b px-5 md:px-12">
      {/* Menu burger - visible seulement si connecté */}
      <div className="flex items-center justify-start w-12 md:w-16">
        {isConnected && (
          <AlignJustify className="size-5 md:size-6 cursor-pointer hover:text-gray-600 transition-colors" />
        )}
      </div>

      {/* Logo et barre de recherche */}
      <div className="flex-1 md:w-9/12 flex items-center space-x-2 md:space-x-10">
        <Link href={"/home"}
          className="font-sans text-lg md:text-2xl cursor-pointer hover:text-gray-700 transition-colors whitespace-nowrap"
        >
         <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARMAAAC3CAMAAAAGjUrGAAAAJ1BMVEUAh1H80RboES391hXygCLnAC4AgVQAjVP/1g7zACr/2wwAh1T9fx0xhM0AAAABWUlEQVR4nO3Qxw3DAAwAMac6bf95M8D9BQggR+BxTHq+LguMljhx4sSJEydOwkk5KSflpJyUk3JSTspJOSkn5aSclJNyUk7KSTkpJ+WknJSTclJOykk5KSflpJyUk3JSTspJOSkn5aSclJNyUk7KSTkpJ+WknJSTclJOykk5KSflpJyUk3JSTspJOSkn5aSclJNyUk7KSTkpJ+WknJSTclJOykk5KSflpJyUk3JSTspJOanhk89tgdmT7+++wOzJ+X4sMH1yXcBJOSkn5aSclJNyUk7KSTkpJ+WknJSTclJOykk5KSflpJyUk3JSTspJOSkn5aSclJNyUk7KSTkpJ+WknJSTclJOykk5KSflpJyUk3JSTspJOSkn5aSclJNyUk7KSTkpJ+WknJSTclJOykk5KSflpJyUk3JSTspJOSkn5aSclJNyUk7KSTkpJ+WknJSTclJOykn9AWKTv2zGCenoAAAAAElFTkSuQmCC" alt="DRAPEAU" className="w-10 h-6" />
        </Link>

        {isConnected && (
          <div className="hidden sm:flex items-center border space-x-4 rounded-sm pl-3 hover:shadow-md transition-shadow flex-1 max-w-xs lg:max-w-sm">
            <Search className="size-4 md:size-5 text-gray-500" />
            <Input
              placeholder="Rechercher..."
              className="rounded-none w-full h-8 md:h-10 focus-visible:border-0 border-0 focus-visible:ring-0 text-sm md:text-base"
            />
          </div>
        )}
      </div>

      {/* Actions utilisateur */}
      {isConnected ? (
        <div className="flex items-center justify-end space-x-2 md:space-x-6 lg:space-x-8 w-auto">
          {/* Bouton Écrire - masqué sur mobile */}
            {hideCreateFonctionnality ? "" : (<Link href={"/new-story"} className="hidden md:flex space-x-3 items-center cursor-pointer justify-center hover:text-gray-600 transition-colors">
                <NotebookPen className="size-5 lg:size-6" />
                <span className="text-base lg:text-lg">Écrire</span>
            </Link>)}

          {/* Notifications */}
          <MailWarning className="hidden md:block size-5 md:size-6 cursor-pointer hover:text-gray-600 transition-colors" />

          {/* Menu utilisateur */}
          <Popover open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <PopoverTrigger asChild>
              <Avatar className="size-7 md:size-8 cursor-pointer hover:ring-2 hover:ring-gray-300 transition-all">
                <AvatarImage src="https://github.com/leerob.png" alt="Avatar utilisateur" />
                <AvatarFallback>LR</AvatarFallback>
              </Avatar>
            </PopoverTrigger>
            <PopoverContent
              className="w-56 md:w-64 overflow-hidden rounded-sm p-0"
              align="end"
            >
              <div className="py-2">
                {/* Options mobile seulement */}
                <div className="md:hidden">
                  {/* Bouton Écrire */}
                    {hideCreateFonctionnality ? "" : ( <div
                        onClick={() => {
                          handleMenuItemClick("Écrire")
                        }}
                        className="flex items-center px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                        <NotebookPen className="w-4 h-4 mr-3" />
                        <span>Écrire</span>
                    </div>)}

                  {/* Notifications */}
                  <div
                    onClick={() => handleMenuItemClick("Notifications")}
                    className="flex items-center px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 transition-colors"
                  >
                    <MailWarning className="w-4 h-4 mr-3" />
                    <span>Notifications</span>
                  </div>

                  <div className="border-t border-gray-200 my-1" />
                </div>

                {/* Menu principal */}
                {menuData.map((section, sectionIndex) => (
                  <div key={sectionIndex}>
                    {section.map((item) => {
                      const IconComponent = item.icon;
                      return (
                        <div
                          key={item.label}
                          onClick={() => handleMenuItemClick(item.label)}
                          className="flex items-center px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 transition-colors"
                        >
                          <IconComponent className="w-4 h-4 mr-3" />
                          <span>{item.label}</span>
                        </div>
                      );
                    })}
                    {/* Séparateur entre les sections (sauf pour la dernière) */}
                    {sectionIndex < menuData.length - 1 && (
                      <div className="border-t border-gray-200 my-1" />
                    )}
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        </div>
      ) : (
        <div className="flex items-center justify-end space-x-2 md:space-x-5 w-auto md:w-2/12">
          <Button
            variant="outline"
            className="cursor-pointer text-xs md:text-sm px-2 md:px-4 py-1 md:py-2 h-8 md:h-auto"
          >
              {"S'inscrire"}
          </Button>
          <Button className="cursor-pointer text-xs md:text-sm px-2 md:px-4 py-1 md:py-2 h-8 md:h-auto">
            Se connecter
          </Button>
        </div>
      )}
    </div>
    </>

  );
}