import { NavLink, useNavigate } from "react-router";
import {
  LayoutDashboard,
  Headphones,
  Bot,
  FileText,
  PhoneCall,
  Briefcase,
  Target,
  Workflow,
  Filter,
  BarChart3,
  Shield,
  Activity,
  Settings,
  ChevronLeft,
  User,
  LogOut,
  Building2,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import { clearCurrentUser, getCurrentUser, getRoleLabel, getUserInitials } from "../../lib/session";

const menuItems = [
  { icon: Headphones, label: "Operação", path: "/operacao" },
  { icon: Briefcase, label: "Carteiras e Fases", path: "/carteiras" },
  { icon: Target, label: "Planejamento", path: "/planejamento" },
  { icon: Workflow, label: "Prompt n8n", path: "/prompt-n8n" },
  { icon: Shield, label: "Administração", path: "/administracao" },
  { icon: Building2, label: "Fornecedores", path: "/fornecedores" },
];

const allowedByRole = {
  admin: menuItems.map((item) => item.path),
  planejamento: ["/carteiras", "/planejamento", "/prompt-n8n"],
  operador: ["/operacao"],
};

export function Sidebar() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const user = getCurrentUser();

  const portfolioOptions = useMemo(() => {
    const defaults = [
      { value: "cobranca-30", label: "Cobrança 30 dias" },
      { value: "cobranca-60", label: "Cobrança 60 dias" },
      { value: "cobranca-90", label: "Cobrança 90+ dias" },
      { value: "renegociacao", label: "Renegociação" },
      { value: "preventiva", label: "Preventiva" },
    ];

    if (user?.carteira && !defaults.some((item) => item.label === user.carteira)) {
      defaults.unshift({ value: "carteira-atual", label: user.carteira });
    }

    return defaults;
  }, [user?.carteira]);

  const [selectedPortfolio, setSelectedPortfolio] = useState(portfolioOptions[0]?.value || "cobranca-30");

  const visibleItems = useMemo(() => {
    const profile = user?.perfil || "operador";
    const allowedPaths = allowedByRole[profile] || allowedByRole.operador;
    return menuItems.filter((item) => allowedPaths.includes(item.path));
  }, [user?.perfil]);

  const handleLogout = () => {
    clearCurrentUser();
    navigate("/login", { replace: true });
  };

  return (
    <aside
      className={`bg-[#1F1F22] border-r border-[#3A3A42] flex flex-col transition-all duration-300 ${
        collapsed ? "w-20" : "w-72"
      }`}
    >
      <div className="h-16 flex items-center justify-between px-4 border-b border-[#3A3A42]">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F5C400] to-[#FFD84D] flex items-center justify-center">
              <span className="text-[#0A0A0A] font-bold text-sm">J71</span>
            </div>
            <span className="text-[#F5F5F5] font-semibold text-lg">Jacket71</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="text-[#A7A7B0] hover:text-[#F5C400] hover:bg-[#2B2B31]"
        >
          <ChevronLeft className={`w-5 h-5 transition-transform ${collapsed ? "rotate-180" : ""}`} />
        </Button>
      </div>

      {!collapsed && (
        <div className="px-4 py-4 space-y-3">
          <Select value={selectedPortfolio} onValueChange={setSelectedPortfolio}>
            <SelectTrigger className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {portfolioOptions.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="rounded-lg border border-[#3A3A42] bg-[#161618] px-3 py-2">
            <p className="text-[11px] uppercase tracking-wide text-[#A7A7B0]">Carteira logada</p>
            <p className="text-sm text-[#F5F5F5] mt-1">{user?.carteira || "Não informada"}</p>
          </div>
        </div>
      )}

      <nav className="flex-1 overflow-y-auto py-2 px-3">
        <div className="space-y-1">
          {visibleItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  isActive
                    ? "bg-[#F5C400] text-[#0A0A0A] font-medium shadow-[0_0_20px_rgba(245,196,0,0.2)]"
                    : "text-[#A7A7B0] hover:text-[#F5F5F5] hover:bg-[#2B2B31]"
                }`
              }
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="text-sm">{item.label}</span>}
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="border-t border-[#3A3A42] p-4">
        {collapsed ? (
          <Avatar className="w-10 h-10 cursor-pointer">
            <AvatarFallback className="bg-[#F5C400] text-[#0A0A0A] font-semibold">
              {getUserInitials(user?.nome)}
            </AvatarFallback>
          </Avatar>
        ) : (
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarFallback className="bg-[#F5C400] text-[#0A0A0A] font-semibold">
                {getUserInitials(user?.nome)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#F5F5F5] truncate">{user?.nome || "Usuário Jacket71"}</p>
              <p className="text-xs text-[#A7A7B0] truncate">{getRoleLabel(user?.perfil)}</p>
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="w-8 h-8 text-[#A7A7B0] hover:text-[#F5C400] hover:bg-[#2B2B31]"
              >
                <User className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                className="w-8 h-8 text-[#A7A7B0] hover:text-[#EF4444] hover:bg-[#2B2B31]"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
