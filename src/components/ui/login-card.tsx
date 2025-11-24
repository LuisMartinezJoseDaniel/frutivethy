import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginCard() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background px-4">
      <Card className="w-full max-w-md md:max-w-2xl md:flex md:overflow-hidden rounded-3xl shadow-lg border-border/50">
        {/* Right side - Login form */}
        <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
          <div className="space-y-8">
            {/* Header */}
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Bienvenido</h1>
              <p className="text-muted-foreground text-sm">
                Accede a tu cuenta de Frutivethy
              </p>
            </div>

            {/* Form Fields */}
            <form className="space-y-6">
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  className="rounded-xl border-border bg-input text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="text-foreground font-medium"
                >
                  Contraseña
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="rounded-xl border-border bg-input text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
                <a
                  href="#"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors inline-block mt-1"
                >
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-accent text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md"
              >
                Iniciar sesión
              </Button>
            </form>

            {/* Sign up link */}
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                ¿No tienes cuenta?{" "}
                <a
                  href="#"
                  className="text-primary hover:text-accent font-semibold transition-colors"
                >
                  Crear cuenta
                </a>
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
