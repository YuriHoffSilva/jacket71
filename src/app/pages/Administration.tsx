import { useEffect, useMemo, useState } from "react";
import { RefreshCw, Search, Shield, Trash2, UserPlus, AlertCircle, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { deleteUser, listUsers, createUser, type CreateUserPayload, type JacketUser } from "../lib/integrations";
import { getCurrentUser, getRouteForRole, getRoleLabel, getUserInitials } from "../lib/session";
import { useNavigate } from "react-router";

const initialForm: CreateUserPayload = {
  nome: "",
  email: "",
  senha: "",
  perfil: "operador",
  carteira: "",
};

export function Administration() {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const [users, setUsers] = useState<JacketUser[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [form, setForm] = useState<CreateUserPayload>(initialForm);

  useEffect(() => {
    if (!currentUser) {
      navigate("/login", { replace: true });
      return;
    }

    if (currentUser.perfil !== "admin") {
      navigate(getRouteForRole(currentUser.perfil), { replace: true });
      return;
    }

    void loadUsers();
  }, [currentUser, navigate]);

  async function loadUsers() {
    setIsLoading(true);
    setMessage(null);

    try {
      const data = await listUsers();
      setUsers(data);
    } catch {
      setMessage({ type: "error", text: "Não foi possível carregar os usuários do Supabase." });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCreateUser(event: React.FormEvent) {
    event.preventDefault();
    setIsSaving(true);
    setMessage(null);

    try {
      const created = await createUser(form);
      if (created) {
        setUsers((previous) => [created, ...previous]);
      } else {
        await loadUsers();
      }
      setForm(initialForm);
      setMessage({ type: "success", text: "Usuário criado com sucesso no banco de dados." });
    } catch (error) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Não foi possível cadastrar o usuário.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteUser(user: JacketUser) {
    if (user.perfil === "admin") {
      setMessage({ type: "error", text: "A exclusão de administradores foi bloqueada na interface." });
      return;
    }

    const confirmed = window.confirm(`Excluir o usuário ${user.nome}?`);
    if (!confirmed) return;

    setMessage(null);
    try {
      await deleteUser(user.id);
      setUsers((previous) => previous.filter((item) => item.id !== user.id));
      setMessage({ type: "success", text: "Usuário removido com sucesso." });
    } catch {
      setMessage({ type: "error", text: "Não foi possível excluir o usuário selecionado." });
    }
  }

  const filteredUsers = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return users;

    return users.filter((user) =>
      [user.nome, user.email, user.perfil, user.carteira || ""].some((field) => field.toLowerCase().includes(term))
    );
  }, [search, users]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Administração</h1>
          <p className="text-sm text-[#A7A7B0]">CRUD ligado diretamente à tabela <strong className="text-[#F5F5F5]">usuarios</strong> do Supabase.</p>
        </div>
        <Button onClick={() => void loadUsers()} variant="outline" className="bg-[#1F1F22] border-[#3A3A42] text-[#F5F5F5]">
          <RefreshCw className="w-4 h-4 mr-2" />
          Atualizar
        </Button>
      </div>

      {message && (
        <div
          className={`flex items-start gap-3 rounded-lg border px-4 py-3 ${
            message.type === "success"
              ? "border-[#22C55E]/30 bg-[#22C55E]/10 text-[#86EFAC]"
              : "border-[#EF4444]/30 bg-[#EF4444]/10 text-[#FCA5A5]"
          }`}
        >
          {message.type === "success" ? <CheckCircle2 className="w-4 h-4 mt-0.5" /> : <AlertCircle className="w-4 h-4 mt-0.5" />}
          <p className="text-sm">{message.text}</p>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_380px] gap-6">
        <Card className="bg-[#1F1F22] border-[#3A3A42]">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-3">
              <CardTitle className="text-[#F5F5F5]">Usuários cadastrados</CardTitle>
              <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#F5C400]">
                {filteredUsers.length} registro(s)
              </Badge>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A7A7B0]" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar por nome, e-mail, perfil ou carteira"
                className="pl-10 bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]"
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {isLoading ? (
              <div className="rounded-lg border border-dashed border-[#3A3A42] px-4 py-10 text-center text-sm text-[#A7A7B0]">
                Carregando usuários do banco...
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="rounded-lg border border-dashed border-[#3A3A42] px-4 py-10 text-center text-sm text-[#A7A7B0]">
                Nenhum usuário encontrado para o filtro informado.
              </div>
            ) : (
              filteredUsers.map((user) => (
                <div key={user.id} className="rounded-xl border border-[#3A3A42] bg-[#161618] p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-[#F5C400] text-[#0A0A0A] font-semibold">
                          {getUserInitials(user.nome)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm font-semibold text-[#F5F5F5] truncate">{user.nome}</h3>
                          <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#F5C400]">
                            {getRoleLabel(user.perfil)}
                          </Badge>
                          {user.carteira && (
                            <Badge variant="outline" className="bg-[#22C55E]/10 border-[#22C55E]/20 text-[#86EFAC]">
                              {user.carteira}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-[#A7A7B0] mt-1">{user.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
                        <Shield className="w-3 h-3 mr-1" />
                        {user.perfil}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        disabled={user.perfil === "admin"}
                        onClick={() => void handleDeleteUser(user)}
                        className="text-[#A7A7B0] hover:text-[#EF4444] hover:bg-[#2B2B31] disabled:opacity-40"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card className="bg-[#1F1F22] border-[#3A3A42]">
          <CardHeader>
            <CardTitle className="text-[#F5F5F5] flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-[#F5C400]" />
              Novo usuário
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleCreateUser}>
              <div className="space-y-2">
                <Label className="text-[#F5F5F5]">Nome completo</Label>
                <Input className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]" value={form.nome} onChange={(event) => setForm((prev) => ({ ...prev, nome: event.target.value }))} required />
              </div>

              <div className="space-y-2">
                <Label className="text-[#F5F5F5]">E-mail</Label>
                <Input type="email" className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]" value={form.email} onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))} required />
              </div>

              <div className="space-y-2">
                <Label className="text-[#F5F5F5]">Senha</Label>
                <Input className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]" value={form.senha} onChange={(event) => setForm((prev) => ({ ...prev, senha: event.target.value }))} required />
              </div>

              <div className="space-y-2">
                <Label className="text-[#F5F5F5]">Perfil</Label>
                <Select value={form.perfil} onValueChange={(value: JacketUser["perfil"]) => setForm((prev) => ({ ...prev, perfil: value }))}>
                  <SelectTrigger className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="operador">Operador</SelectItem>
                    <SelectItem value="planejamento">Planejamento</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-[#F5F5F5]">Carteira</Label>
                <Input className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]" value={form.carteira || ""} onChange={(event) => setForm((prev) => ({ ...prev, carteira: event.target.value }))} placeholder="Opcional" />
              </div>

              <Button disabled={isSaving} className="w-full bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]">
                <UserPlus className="w-4 h-4 mr-2" />
                {isSaving ? "Salvando..." : "Cadastrar usuário"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
