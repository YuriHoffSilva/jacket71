import { Bell, HelpCircle, Zap, ChevronRight, Database, Workflow } from "lucide-react";
import { useLocation } from "react-router";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { getCurrentUser, getRoleLabel } from "../../lib/session";

const routeNames: Record<string, string> = {
  "/": "Dashboard",
  "/operacao": "Operação",
  "/ia-autoatendimento": "IA Autoatendimento",
  "/templates": "Templates",
  "/callbacks": "Callbacks",
  "/carteiras": "Carteiras e Fases",
  "/planejamento": "Planejamento",
  "/prompt-n8n": "Prompt n8n",
  "/higienizacao": "Higienização",
  "/relatorios": "Relatórios",
  "/administracao": "Administração",
  "/auditoria": "Auditoria",
  "/configuracoes": "Configurações",
};

export function Topbar() {
  const location = useLocation();
  const currentRoute = routeNames[location.pathname] || "Jacket71";
  const user = getCurrentUser();

  return (
    <header className="h-16 bg-[#1F1F22] border-b border-[#3A3A42] flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1 max-w-2xl">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-[#A7A7B0]">Jacket71</span>
          <ChevronRight className="w-4 h-4 text-[#3A3A42]" />
          <span className="text-[#F5F5F5] font-medium">{currentRoute}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden lg:flex items-center gap-2">
          <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#F5C400]">
            {user?.carteira || "Sem carteira"}
          </Badge>
          <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#A7A7B0]">
            {getRoleLabel(user?.perfil)}
          </Badge>
          <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#22C55E]">
            <Database className="w-3.5 h-3.5 mr-1" /> Supabase
          </Badge>
          <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#3B82F6]">
            <Workflow className="w-3.5 h-3.5 mr-1" /> n8n
          </Badge>
        </div>

        <div className="w-px h-6 bg-[#3A3A42]" />

        <Button variant="ghost" size="icon" className="text-[#A7A7B0] hover:text-[#F5C400] hover:bg-[#2B2B31]">
          <Zap className="w-5 h-5" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-[#A7A7B0] hover:text-[#F5C400] hover:bg-[#2B2B31] relative"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#22C55E] rounded-full" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 bg-[#2B2B31] border-[#3A3A42]">
            <div className="p-3 border-b border-[#3A3A42]">
              <h4 className="text-sm font-medium text-[#F5F5F5]">Status da integração</h4>
            </div>
            <DropdownMenuItem className="text-[#F5F5F5] hover:bg-[#1F1F22]">
              <div className="flex flex-col gap-1">
                <p className="text-sm">Banco conectado à tabela de usuários</p>
                <p className="text-xs text-[#A7A7B0]">Autenticação e administração operando via Supabase</p>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-[#F5F5F5] hover:bg-[#1F1F22]">
              <div className="flex flex-col gap-1">
                <p className="text-sm">Copilot pronto para acionar o n8n</p>
                <p className="text-xs text-[#A7A7B0]">Operação e tela de prompt enviam payload com contexto</p>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="ghost" size="icon" className="text-[#A7A7B0] hover:text-[#F5C400] hover:bg-[#2B2B31]">
          <HelpCircle className="w-5 h-5" />
        </Button>
      </div>
    </header>
  );
}
