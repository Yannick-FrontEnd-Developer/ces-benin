import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  return (
    <form className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">ESPACE ADMINISTRATEUR</h1>
        <p className="text-muted-foreground text-sm text-balance">
          Entrez vos identifiants pour vous connecter
        </p>
      </div>
      <div className="grid gap-6">
        <div className="grid gap-3">
          <Label htmlFor="username">Nom d&apos;utilisateur</Label>
          <Input id="username" type="text" placeholder="Entrez votre nom d'utilisateur" required />
        </div>
        <div className="grid gap-3">
          <div className="flex items-center">
            <Label htmlFor="password">Mot de passe</Label>
          </div>
          <Input id="password" type="password" placeholder="Entrez votre mot de passe" required />
        </div>
        <Button type="submit" className="w-full">
          Se connecter
        </Button>
      </div>
    </form>
  )
}
