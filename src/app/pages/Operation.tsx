import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Filter,
  Send,
  Paperclip,
  MoreVertical,
  AlertCircle,
  TrendingUp,
  Clock,
  Bot,
  Copy,
  Sparkles,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { ScrollArea } from "../components/ui/scroll-area";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Separator } from "../components/ui/separator";
import { Progress } from "../components/ui/progress";
import { getCurrentUser, getRouteForRole, getUserInitials } from "../lib/session";
import { triggerCopilotWebhook } from "../lib/integrations";
import { useNavigate } from "react-router";

type Conversation = {
  id: number;
  name: string;
  cpf: string;
  contract: string;
  value: string;
  numericValue: number;
  status: "negociando" | "aguardando" | "ativa";
  priority: "alta" | "média" | "baixa";
  phase: string;
  portfolio: string;
  channel: string;
  lastInteraction: string;
  risk: "alto" | "médio" | "baixo";
  daysLate: number;
};

type TimelineMessage = {
  id: string;
  type: "client" | "operator" | "ai-suggestion";
  content: string;
  time: string;
  status?: "read" | "delivered";
};

type CopilotMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const baseConversations: Conversation[] = [
  {
    id: 1,
    name: "Maria Silva",
    cpf: "***123.456-**",
    contract: "#82473",
    value: "R$ 2.450,00",
    numericValue: 2450,
    status: "negociando",
    priority: "alta",
    phase: "Negociação",
    portfolio: "Cobrança 30d",
    channel: "WhatsApp",
    lastInteraction: "2min",
    risk: "médio",
    daysLate: 45,
  },
  {
    id: 2,
    name: "João Santos",
    cpf: "***987.654-**",
    contract: "#82472",
    value: "R$ 1.820,00",
    numericValue: 1820,
    status: "aguardando",
    priority: "média",
    phase: "Primeira Abordagem",
    portfolio: "Cobrança 60d",
    channel: "WhatsApp",
    lastInteraction: "15min",
    risk: "baixo",
    daysLate: 28,
  },
  {
    id: 3,
    name: "Ana Costa",
    cpf: "***456.789-**",
    contract: "#82471",
    value: "R$ 5.200,00",
    numericValue: 5200,
    status: "ativa",
    priority: "alta",
    phase: "Fechamento",
    portfolio: "Cobrança 90+",
    channel: "WhatsApp",
    lastInteraction: "5min",
    risk: "alto",
    daysLate: 93,
  },
];

const initialMessagesByConversation: Record<number, TimelineMessage[]> = {
  1: [
    { id: "1", type: "client", content: "Olá, recebi uma mensagem sobre meu contrato em atraso.", time: "14:32", status: "read" },
    { id: "2", type: "operator", content: "Olá Maria! Estou aqui para te ajudar a resolver essa pendência. Vamos encontrar a melhor condição juntos.", time: "14:33", status: "read" },
    { id: "3", type: "client", content: "Estou passando por dificuldades financeiras no momento...", time: "14:35", status: "read" },
  ],
  2: [
    { id: "4", type: "client", content: "Consigo pagar só no começo do próximo mês.", time: "10:10", status: "delivered" },
    { id: "5", type: "operator", content: "Perfeito, João. Posso avaliar uma opção alinhada com essa data.", time: "10:11", status: "read" },
  ],
  3: [
    { id: "6", type: "client", content: "Preciso de desconto, senão não consigo seguir.", time: "09:45", status: "read" },
    { id: "7", type: "operator", content: "Posso montar uma proposta equilibrando entrada e parcelamento. Vou te apresentar um cenário.", time: "09:47", status: "read" },
  ],
};

function nowTime() {
  return new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function initialCopilotMessages(operatorName: string, carteira: string | null | undefined, conversation: Conversation): CopilotMessage[] {
  return [
    {
      id: `welcome-${conversation.id}`,
      role: "assistant",
      content: `Olá, ${operatorName}! Carteira ativa: ${carteira || "não definida"}. Me descreva a situação do cliente ${conversation.name} e eu monto a melhor abordagem via WhatsApp.`,
    },
  ];
}

export function Operation() {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const [selectedConv, setSelectedConv] = useState(baseConversations[0]);
  const [messageInput, setMessageInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [messagesByConversation, setMessagesByConversation] = useState(initialMessagesByConversation);
  const [copilotMessages, setCopilotMessages] = useState<CopilotMessage[]>(() =>
    initialCopilotMessages(currentUser?.nome || "Operador", currentUser?.carteira, baseConversations[0])
  );
  const [isLoading, setIsLoading] = useState(false);
  const [lastSuggestion, setLastSuggestion] = useState("");
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (!currentUser) {
      navigate("/login", { replace: true });
      return;
    }

    if (currentUser.perfil !== "operador" && currentUser.perfil !== "admin") {
      navigate(getRouteForRole(currentUser.perfil), { replace: true });
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    setCopilotMessages(initialCopilotMessages(currentUser?.nome || "Operador", currentUser?.carteira, selectedConv));
    setLastSuggestion("");
    setStatus(null);
  }, [selectedConv, currentUser?.nome, currentUser?.carteira]);

  const visibleConversations = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return baseConversations;

    return baseConversations.filter((conversation) =>
      [conversation.name, conversation.contract, conversation.phase, conversation.portfolio]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [searchTerm]);

  const activeMessages = messagesByConversation[selectedConv.id] || [];

  const closingProbability = Math.min(92, Math.max(38, 55 + (selectedConv.priority === "alta" ? 14 : 0) - (selectedConv.risk === "alto" ? 12 : 0) + (selectedConv.status === "negociando" ? 10 : 0)));
  const churnRisk = Math.min(95, Math.max(12, selectedConv.risk === "alto" ? 68 : selectedConv.risk === "médio" ? 34 : 19));
  const sentimentLabel = selectedConv.risk === "alto" ? "Sensível" : selectedConv.status === "negociando" ? "Receptivo" : "Neutro";

  async function handleSendToCopilot() {
    const trimmedMessage = messageInput.trim();
    if (!trimmedMessage || !currentUser) return;

    setIsLoading(true);
    setStatus(null);

    const operatorMessage: TimelineMessage = {
      id: `operator-${Date.now()}`,
      type: "operator",
      content: trimmedMessage,
      time: nowTime(),
      status: "delivered",
    };

    setMessagesByConversation((previous) => ({
      ...previous,
      [selectedConv.id]: [...(previous[selectedConv.id] || []), operatorMessage],
    }));

    const newCopilotHistory = [...copilotMessages, { id: `user-${Date.now()}`, role: "user", content: trimmedMessage }];
    setCopilotMessages(newCopilotHistory);
    setMessageInput("");

    try {
      const reply = await triggerCopilotWebhook({
        message: trimmedMessage,
        history: newCopilotHistory.map(({ role, content }) => ({ role, content })),
        usuario: {
          nome: currentUser.nome,
          perfil: currentUser.perfil,
          carteira: currentUser.carteira,
          email: currentUser.email,
        },
        cliente: {
          nome: selectedConv.name,
          contrato: selectedConv.contract,
          valor: selectedConv.value,
          dias_atraso: selectedConv.daysLate,
          fase: selectedConv.phase,
          risco: selectedConv.risk,
          prioridade: selectedConv.priority,
          canal: selectedConv.channel,
        },
      });

      const assistantMessage: CopilotMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: reply,
      };

      setCopilotMessages((previous) => [...previous, assistantMessage]);
      setLastSuggestion(reply);
      setStatus({ type: "success", text: "Sugestão recebida do webhook n8n com sucesso." });

      setMessagesByConversation((previous) => ({
        ...previous,
        [selectedConv.id]: [
          ...(previous[selectedConv.id] || []),
          {
            id: `ai-${Date.now()}`,
            type: "ai-suggestion",
            content: reply,
            time: nowTime(),
          },
        ],
      }));
    } catch {
      setStatus({ type: "error", text: "Falha ao acionar o n8n para esta sugestão." });
      setCopilotMessages((previous) => [
        ...previous,
        {
          id: `assistant-error-${Date.now()}`,
          role: "assistant",
          content: "Não consegui falar com o webhook agora. Tente novamente em instantes.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-4">
      <div className="w-80 bg-[#1F1F22] border border-[#3A3A42] rounded-lg flex flex-col">
        <div className="p-4 border-b border-[#3A3A42]">
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A7A7B0]" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nome, contrato..."
              className="pl-10 bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1 bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
              <Filter className="w-4 h-4 mr-1" />
              Filtros
            </Button>
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {visibleConversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => setSelectedConv(conv)}
                className={`p-3 rounded-lg cursor-pointer transition-all ${
                  selectedConv.id === conv.id ? "bg-[#F5C400]/10 border border-[#F5C400]/30" : "bg-[#2B2B31] hover:bg-[#2B2B31]/70"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-medium text-[#F5F5F5] truncate">{conv.name}</p>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          conv.priority === "alta"
                            ? "bg-[#EF4444]/10 border-[#EF4444]/20 text-[#EF4444]"
                            : conv.priority === "média"
                            ? "bg-[#F59E0B]/10 border-[#F59E0B]/20 text-[#F59E0B]"
                            : "bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]"
                        }`}
                      >
                        {conv.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-[#A7A7B0]">{conv.contract} • {conv.value}</p>
                  </div>
                  <span className="text-xs text-[#A7A7B0]">{conv.lastInteraction}</span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#A7A7B0] text-xs">{conv.channel}</Badge>
                  <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#A7A7B0] text-xs">{conv.phase}</Badge>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div className="flex-1 bg-[#1F1F22] border border-[#3A3A42] rounded-lg flex flex-col">
        <div className="p-4 border-b border-[#3A3A42]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarFallback className="bg-[#F5C400] text-[#0A0A0A]">
                  {getUserInitials(selectedConv.name)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium text-[#F5F5F5]">{selectedConv.name}</p>
                <p className="text-xs text-[#A7A7B0]">{selectedConv.cpf} • {selectedConv.contract}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="text-[#A7A7B0] hover:text-[#F5C400]">
              <MoreVertical className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#F5C400]">{selectedConv.portfolio}</Badge>
            <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#A7A7B0]">{selectedConv.phase}</Badge>
            <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#A7A7B0]">{selectedConv.value}</Badge>
            <Badge
              variant="outline"
              className={
                selectedConv.risk === "alto"
                  ? "bg-[#EF4444]/10 border-[#EF4444]/20 text-[#EF4444]"
                  : selectedConv.risk === "médio"
                  ? "bg-[#F59E0B]/10 border-[#F59E0B]/20 text-[#F59E0B]"
                  : "bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]"
              }
            >
              Risco: {selectedConv.risk}
            </Badge>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {activeMessages.map((msg) =>
              msg.type === "ai-suggestion" ? (
                <div key={msg.id} className="flex justify-center">
                  <div className="max-w-xl p-3 bg-[#F5C400]/10 border border-[#F5C400]/20 rounded-lg">
                    <p className="text-xs text-[#F5C400] text-center whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ) : (
                <div key={msg.id} className={`flex ${msg.type === "operator" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-md p-3 rounded-lg ${msg.type === "operator" ? "bg-[#F5C400] text-[#0A0A0A]" : "bg-[#2B2B31] text-[#F5F5F5]"}`}>
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs opacity-70">{msg.time}</span>
                      {msg.type === "operator" && msg.status && <span className="text-xs opacity-70">{msg.status === "read" ? "Lida" : "Enviada"}</span>}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-[#3A3A42]">
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="text-[#A7A7B0] hover:text-[#F5C400]">
              <Paperclip className="w-5 h-5" />
            </Button>
            <Textarea
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder="Descreva a situação do cliente ou peça uma sugestão ao Copilot..."
              className="flex-1 resize-none bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]"
              rows={2}
            />
            <Button onClick={() => void handleSendToCopilot()} disabled={isLoading || !messageInput.trim()} className="bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]">
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      <div className="w-96 bg-[#1F1F22] border border-[#3A3A42] rounded-lg flex flex-col">
        <div className="p-4 border-b border-[#3A3A42]">
          <div className="flex items-center gap-2 mb-2">
            <Bot className="w-5 h-5 text-[#F5C400]" />
            <h3 className="text-sm font-semibold text-[#F5F5F5]">IA Copilot</h3>
            <Badge variant="outline" className="ml-auto bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E] text-xs">n8n ativo</Badge>
          </div>
          <p className="text-xs text-[#A7A7B0]">O payload enviado inclui operador, carteira, histórico e contexto do cliente selecionado.</p>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {status && (
              <div className={`rounded-lg border p-3 text-sm ${status.type === "success" ? "border-[#22C55E]/30 bg-[#22C55E]/10 text-[#86EFAC]" : "border-[#EF4444]/30 bg-[#EF4444]/10 text-[#FCA5A5]"}`}>
                <div className="flex items-start gap-2">
                  {status.type === "success" ? <CheckCircle2 className="w-4 h-4 mt-0.5" /> : <AlertCircle className="w-4 h-4 mt-0.5" />}
                  <p>{status.text}</p>
                </div>
              </div>
            )}

            <Card className="bg-[#2B2B31] border-[#3A3A42]">
              <CardHeader className="p-3">
                <CardTitle className="text-sm text-[#F5F5F5]">Análise da conversa</CardTitle>
              </CardHeader>
              <CardContent className="p-3 pt-0 space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[#A7A7B0]">Probabilidade de fechamento</span>
                    <span className="text-xs font-medium text-[#22C55E]">{closingProbability}%</span>
                  </div>
                  <Progress value={closingProbability} className="h-1.5" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[#A7A7B0]">Risco de evasão</span>
                    <span className="text-xs font-medium text-[#F59E0B]">{churnRisk}%</span>
                  </div>
                  <Progress value={churnRisk} className="h-1.5" />
                </div>

                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-[#A7A7B0]">Sentimento</span>
                  <Badge variant="outline" className="bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E] text-xs">{sentimentLabel}</Badge>
                </div>

                <Separator className="bg-[#3A3A42]" />

                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#F5F5F5]">Intenção detectada</p>
                  <p className="text-xs text-[#A7A7B0]">Cliente em fase {selectedConv.phase.toLowerCase()}, com {selectedConv.daysLate} dias de atraso e ticket {selectedConv.value}. Use abordagem objetiva com fechamento progressivo.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-[#F5C400]/10 to-transparent border-[#F5C400]/30">
              <CardHeader className="p-3">
                <CardTitle className="text-sm text-[#F5F5F5] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#F5C400]" />
                  Última resposta do n8n
                </CardTitle>
              </CardHeader>
              <CardContent className="p-3 pt-0 space-y-3">
                <div className="p-3 bg-[#2B2B31] rounded-lg min-h-[120px]">
                  <p className="text-xs text-[#F5F5F5] whitespace-pre-wrap">{lastSuggestion || "Envie uma solicitação no painel central para gerar uma recomendação dinâmica."}</p>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigator.clipboard.writeText(lastSuggestion || "")}
                    disabled={!lastSuggestion}
                    className="flex-1 bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]"
                  >
                    <Copy className="w-3 h-3 mr-1" />
                    Copiar
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setMessageInput(lastSuggestion)}
                    disabled={!lastSuggestion}
                    className="flex-1 bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]"
                  >
                    <Sparkles className="w-3 h-3 mr-1" />
                    Usar no texto
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#2B2B31] border-[#3A3A42]">
              <CardHeader className="p-3">
                <CardTitle className="text-sm text-[#F5F5F5]">Histórico Copilot</CardTitle>
              </CardHeader>
              <CardContent className="p-3 pt-0 space-y-2">
                {copilotMessages.map((message) => (
                  <div key={message.id} className={`rounded-lg p-3 text-xs whitespace-pre-wrap ${message.role === "assistant" ? "bg-[#1F1F22] text-[#F5F5F5]" : "bg-[#F5C400]/10 text-[#F5C400] border border-[#F5C400]/20"}`}>
                    {message.content}
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-[#2B2B31] border-[#3A3A42]">
              <CardHeader className="p-3">
                <CardTitle className="text-sm text-[#F5F5F5]">Insights rápidos</CardTitle>
              </CardHeader>
              <CardContent className="p-3 pt-0 space-y-2">
                <div className="flex items-start gap-2 p-2 bg-[#1F1F22] rounded">
                  <AlertCircle className="w-4 h-4 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#A7A7B0]">Prioridade {selectedConv.priority} com risco {selectedConv.risk}. Ajuste o tom para manter a conversa aberta.</p>
                </div>
                <div className="flex items-start gap-2 p-2 bg-[#1F1F22] rounded">
                  <TrendingUp className="w-4 h-4 text-[#22C55E] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#A7A7B0]">Use a carteira {currentUser?.carteira || selectedConv.portfolio} como contexto para personalizar a abordagem.</p>
                </div>
                <div className="flex items-start gap-2 p-2 bg-[#1F1F22] rounded">
                  <Clock className="w-4 h-4 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#A7A7B0]">Tempo ideal de retorno: menos de 3 minutos após a objeção do cliente.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
