import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";

export function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-8">
      <div className="max-w-md text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-xl bg-gradient-to-br from-[#F5C400] to-[#FFD84D] flex items-center justify-center shadow-[0_0_30px_rgba(245,196,0,0.3)]">
          <span className="text-[#0A0A0A] font-bold text-3xl">404</span>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-[#F5F5F5] mb-2">Página não encontrada</h1>
          <p className="text-[#A7A7B0]">
            A página que você está procurando não existe ou foi movida.
          </p>
        </div>

        <div className="flex gap-3 justify-center">
          <Link to="/">
            <Button className="bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]">
              <Home className="w-4 h-4 mr-2" />
              Ir para Dashboard
            </Button>
          </Link>
          <Button variant="outline" className="bg-[#1F1F22] border-[#3A3A42] text-[#F5F5F5]" onClick={() => window.history.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>
      </div>
    </div>
  );
}
