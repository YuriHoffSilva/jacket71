import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { Lock, Mail, Shield, TrendingUp, Bot, Zap, AlertCircle } from "lucide-react";
import { loginWithSupabase } from "../lib/integrations";
import { getCurrentUser, getRouteForRole, saveCurrentUser } from "../lib/session";

export function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [rememberAccess, setRememberAccess] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      navigate(getRouteForRole(currentUser.perfil), { replace: true });
    }
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const user = await loginWithSupabase(email, senha);

      if (!user) {
        setErrorMessage("E-mail ou senha incorretos.");
        return;
      }

      saveCurrentUser(user, rememberAccess);
      navigate(getRouteForRole(user.perfil), { replace: true });
    } catch {
      setErrorMessage("Não foi possível conectar ao banco agora. Tente novamente em instantes.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F5C400] to-[#FFD84D] flex items-center justify-center shadow-[0_0_30px_rgba(245,196,0,0.3)]">
                <span className="text-[#0A0A0A] font-bold text-xl">J71</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#F5F5F5]">Jacket71</h1>
                <p className="text-sm text-[#A7A7B0]">IA Copilot Negociadora</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-[#F5F5F5] mb-2">Bem-vindo de volta</h2>
              <p className="text-sm text-[#A7A7B0]">Acesse sua operação integrada com Supabase e n8n.</p>
            </div>

            {errorMessage && (
              <div className="flex items-start gap-3 p-3 rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/10 text-[#FCA5A5]">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <p className="text-sm">{errorMessage}</p>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="text-sm text-[#F5F5F5] mb-1.5 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A7A7B0]" />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="pl-10 bg-[#1F1F22] border-[#3A3A42] text-[#F5F5F5] placeholder:text-[#A7A7B0]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-[#F5F5F5] mb-1.5 block">Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A7A7B0]" />
                  <Input
                    type="password"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    placeholder="••••••••"
                    className="pl-10 bg-[#1F1F22] border-[#3A3A42] text-[#F5F5F5] placeholder:text-[#A7A7B0]"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox id="remember" checked={rememberAccess} onCheckedChange={(value) => setRememberAccess(value === true)} />
                <label htmlFor="remember" className="text-sm text-[#A7A7B0] cursor-pointer">
                  Lembrar acesso
                </label>
              </div>
              <span className="text-sm text-[#F5C400]">Banco online ativo</span>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A] font-semibold shadow-[0_0_30px_rgba(245,196,0,0.2)] transition-all"
            >
              {loading ? "Validando acesso..." : "Entrar"}
            </Button>

            <div className="flex items-center gap-2 p-3 bg-[#1F1F22] border border-[#3A3A42] rounded-lg">
              <Shield className="w-4 h-4 text-[#22C55E]" />
              <p className="text-xs text-[#A7A7B0]">Autenticação realizada na tabela <strong className="text-[#F5F5F5]">usuarios</strong> do Supabase.</p>
            </div>
          </form>

          <div className="mt-8 text-center text-xs text-[#A7A7B0]">Jacket71 • integração ativa com banco e webhook</div>
        </div>
      </div>

      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-[#1F1F22] to-[#0A0A0A] border-l border-[#3A3A42] p-12 items-center justify-center">
        <div className="max-w-md space-y-8">
          <div>
            <h3 className="text-2xl font-bold text-[#F5F5F5] mb-3">Sua operação ficou conectada</h3>
            <p className="text-[#A7A7B0]">Login real no banco, administração de usuários via Supabase e Copilot ligado ao n8n dentro do fluxo operacional.</p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#F5C400]/10 border border-[#F5C400]/20 flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-[#F5C400]" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#F5F5F5] mb-1">Copilot em tempo real</h4>
                <p className="text-sm text-[#A7A7B0]">Mensagens enviadas para o webhook do n8n com histórico, operador e contexto do cliente.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#22C55E]/10 border border-[#22C55E]/20 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 text-[#22C55E]" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#F5F5F5] mb-1">Administração viva</h4>
                <p className="text-sm text-[#A7A7B0]">Cadastro, listagem e exclusão de usuários refletindo diretamente no banco existente.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/20 flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 text-[#3B82F6]" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#F5F5F5] mb-1">Configuração pronta</h4>
                <p className="text-sm text-[#A7A7B0]">As variáveis também ficaram preparadas para customização via arquivo .env.</p>
              </div>
            </div>
          </div>

          <div className="h-1 w-full bg-gradient-to-r from-[#F5C400] via-[#22C55E] to-[#3B82F6] rounded-full opacity-50" />
        </div>
      </div>
    </div>
  );
}
