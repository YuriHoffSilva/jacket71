import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Plus,
  Send,
  Target,
  WandSparkles,
} from "lucide-react";

import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Calendar } from "../components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { getCurrentUser } from "../lib/session";
import {
  type CarteiraRecord,
  type PlanningChatMessage,
  type PlanningContextPayload,
  type PlanningRecord,
  type PlanningResult,
  type PlanningStrategy,
  createPlanejamento,
  generatePlanningStrategies,
  listCarteiras,
  listPlanejamentos,
  refinePlanningStrategies,
  updatePlanejamento,
} from "../lib/integrations";


type PlanningMode = "list" | "create" | "details";

type PlanningFormState = {
  nome: string;
  carteira_id: string;
  carteira_nome: string;
  faixa_atraso_inicial: string;
  faixa_atraso_final: string;
  valor_carteira: string;
  orcamento_disponivel: string;
  objetivo: string;
  observacoes: string;
};

const initialForm: PlanningFormState = {
  nome: "",
  carteira_id: "",
  carteira_nome: "",
  faixa_atraso_inicial: "",
  faixa_atraso_final: "",
  valor_carteira: "",
  orcamento_disponivel: "",
  objetivo: "",
  observacoes: "",
};

function toIsoDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function fromIsoDate(value?: string | null) {
  if (!value) return undefined;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return undefined;
  return new Date(year, month - 1, day, 12, 0, 0);
}

function formatCurrency(value?: number | null) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(value || 0));
}

function formatDateBR(value?: string | null) {
  if (!value) return "-";
  const date = fromIsoDate(value);
  if (!date) return value;
  return new Intl.DateTimeFormat("pt-BR").format(date);
}

function getRemainingBusinessDays(baseDate = new Date()) {
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const currentDay = baseDate.getDate();
  const lastDay = new Date(year, month + 1, 0).getDate();

  const result: string[] = [];

  for (let day = currentDay; day <= lastDay; day += 1) {
    const current = new Date(year, month, day, 12, 0, 0);
    const dayOfWeek = current.getDay();
    const isBusinessDay = dayOfWeek !== 0 && dayOfWeek !== 6;

    if (isBusinessDay) {
      result.push(toIsoDate(current));
    }
  }

  return result;
}

function normalizePlanningResult(value: PlanningRecord["resultado_json"]): PlanningResult | null {
  if (!value || typeof value !== "object") return null;

  const maybe = value as Partial<PlanningResult>;
  if (!Array.isArray(maybe.estrategias)) return null;

  return {
    strategy_set_name: maybe.strategy_set_name || "Estratégias geradas",
    carteira_id: maybe.carteira_id,
    carteira_nome: maybe.carteira_nome,
    faixa_atraso: maybe.faixa_atraso,
    orcamento_disponivel: maybe.orcamento_disponivel,
    valor_carteira: maybe.valor_carteira,
    dias_uteis_restantes: Array.isArray(maybe.dias_uteis_restantes) ? maybe.dias_uteis_restantes : [],
    estrategias: maybe.estrategias || [],
  };
}

function normalizeChat(value: PlanningRecord["chat_json"]): PlanningChatMessage[] {
  if (!Array.isArray(value)) return [];
  return value.filter(Boolean).map((item) => ({
    role: item.role === "assistant" ? "assistant" : "user",
    content: String(item.content || ""),
    created_at: item.created_at,
  }));
}

function buildContextFromForm(form: PlanningFormState): PlanningContextPayload {
  const selectedDate = new Date();
  return {
    nome: form.nome.trim(),
    carteira_id: form.carteira_id || undefined,
    carteira_nome: form.carteira_nome.trim(),
    faixa_atraso_inicial: Number(form.faixa_atraso_inicial),
    faixa_atraso_final: Number(form.faixa_atraso_final),
    valor_carteira: Number(form.valor_carteira || 0),
    orcamento_disponivel: Number(form.orcamento_disponivel),
    objetivo: form.objetivo.trim(),
    observacoes: form.observacoes.trim(),
    dias_uteis_restantes: getRemainingBusinessDays(selectedDate),
  };
}

export function Planning() {
  const user = getCurrentUser();

  const [mode, setMode] = useState<PlanningMode>("list");
  const [planejamentos, setPlanejamentos] = useState<PlanningRecord[]>([]);
  const [carteiras, setCarteiras] = useState<CarteiraRecord[]>([]);
  const [selectedPlanning, setSelectedPlanning] = useState<PlanningRecord | null>(null);

  const [form, setForm] = useState<PlanningFormState>(initialForm);
  const [generatedResult, setGeneratedResult] = useState<PlanningResult | null>(null);
  const [chatMessages, setChatMessages] = useState<PlanningChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [isSavingSelection, setIsSavingSelection] = useState(false);

  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function loadData() {
    setIsLoading(true);

    try {
      const [planningData, carteiraData] = await Promise.all([
        listPlanejamentos(),
        listCarteiras(),
      ]);

      setPlanejamentos(planningData);
      setCarteiras(carteiraData);
    } catch (error) {
      console.error(error);
      setStatus({
        type: "error",
        text: "Não foi possível carregar os planejamentos agora.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const selectedStrategy = useMemo(() => {
    if (!generatedResult || !selectedOptionId) return null;
    return generatedResult.estrategias.find((item) => item.id === selectedOptionId) || null;
  }, [generatedResult, selectedOptionId]);

  const selectedPlanningResult = useMemo(() => {
    if (!selectedPlanning) return null;
    return normalizePlanningResult(selectedPlanning.resultado_json);
  }, [selectedPlanning]);

  const detailStrategy = useMemo(() => {
    if (!selectedPlanning || !selectedPlanningResult) return null;
    const targetId = selectedPlanning.estrategia_selecionada_id;
    if (!targetId) return null;
    return selectedPlanningResult.estrategias.find((item) => item.id === targetId) || null;
  }, [selectedPlanning, selectedPlanningResult]);

  const detailAgendaByDate = useMemo(() => {
    if (!detailStrategy || !selectedDate) return null;
    return detailStrategy.agenda.find((item) => item.data === selectedDate) || null;
  }, [detailStrategy, selectedDate]);

  function resetCreateFlow() {
    setForm(initialForm);
    setGeneratedResult(null);
    setChatMessages([]);
    setChatInput("");
    setSelectedOptionId(null);
    setSelectedDate(null);
    setSelectedPlanning(null);
    setStatus(null);
  }

  function handleNewPlanning() {
    resetCreateFlow();
    setMode("create");
  }

  function handleBackToList() {
    resetCreateFlow();
    setMode("list");
  }

  function updateFormField<K extends keyof PlanningFormState>(field: K, value: PlanningFormState[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

 function applySelectedCarteira(carteiraId: string) {
  const carteira = carteiras.find((item) => item.id === carteiraId);
  const data = (carteira || {}) as Record<string, unknown>;

  const atrasoInicial = getFirstNumber(data, [
    "atraso_inicial",
    "faixa_atraso_inicial",
    "delay_start",
  ]);

  const atrasoFinal = getFirstNumber(data, [
    "atraso_final",
    "faixa_atraso_final",
    "delay_end",
  ]);

  const valorCarteira = getFirstNumber(data, [
    "valor_total",
    "valor",
    "valor_carteira",
    "total_valor",
    "saldo_total",
    "montante_total",
  ]);

  const orcamentoDisponivel = getFirstNumber(data, [
    "orcamento_disponivel",
    "orcamento",
    "orcamento_atual",
    "budget",
  ]);

  setForm((current) => ({
    ...current,
    carteira_id: carteiraId,
    carteira_nome: getFirstString(data, ["nome"]) || "",
    faixa_atraso_inicial: atrasoInicial != null ? String(atrasoInicial) : "",
    faixa_atraso_final: atrasoFinal != null ? String(atrasoFinal) : "",
    valor_carteira: valorCarteira != null ? String(valorCarteira) : "",
    orcamento_disponivel:
      orcamentoDisponivel != null ? String(orcamentoDisponivel) : "",
  }));

  console.log("Carteira selecionada:", carteira);
  console.log("Valor detectado:", valorCarteira);
}


async function handleGenerate() {
  setStatus(null);

  if (!form.nome.trim() || !form.carteira_id) {
    setStatus({
      type: "error",
      text: "Preencha o nome da estratégia e selecione uma carteira.",
    });
    return;
  }

  const carteiraSelecionada = carteiras.find((item) => item.id === form.carteira_id);
  console.log("CHAVES DA CARTEIRA:", Object.keys(carteiraSelecionada || {}));
  console.log("CARTEIRA COMPLETA:", JSON.stringify(carteiraSelecionada, null, 2));
  if (!carteiraSelecionada) {
    setStatus({
      type: "error",
      text: "Não foi possível localizar a carteira selecionada.",
    });
    return;
  }

  const data = carteiraSelecionada as Record<string, unknown>;

  const atrasoInicial = getFirstNumber(data, [
    "atraso_inicial",
    "faixa_atraso_inicial",
    "delay_start",
  ]);

  const atrasoFinal = getFirstNumber(data, [
    "atraso_final",
    "faixa_atraso_final",
    "delay_end",
  ]);

  const valorCarteira = getFirstNumber(data, [
    "valor_total",
    "valor",
    "valor_carteira",
    "total_valor",
    "saldo_total",
    "montante_total",
  ]);

  const orcamentoDisponivel = getFirstNumber(data, [
    "orcamento_disponivel",
    "orcamento",
    "orcamento_atual",
    "budget",
  ]);

  const nextForm: PlanningFormState = {
    ...form,
    carteira_nome: getFirstString(data, ["nome"]) || form.carteira_nome || "",
    faixa_atraso_inicial:
      atrasoInicial != null ? String(atrasoInicial) : form.faixa_atraso_inicial,
    faixa_atraso_final:
      atrasoFinal != null ? String(atrasoFinal) : form.faixa_atraso_final,
    valor_carteira:
      valorCarteira != null ? String(valorCarteira) : form.valor_carteira,
    orcamento_disponivel:
      orcamentoDisponivel != null
        ? String(orcamentoDisponivel)
        : form.orcamento_disponivel,
    objetivo: form.objetivo,
    observacoes: form.observacoes,
  };

  console.log("Dados da carteira para gerar:", carteiraSelecionada);
  console.log("nextForm:", nextForm);

 if (
  !nextForm.carteira_nome.trim() ||
  !nextForm.faixa_atraso_inicial ||
  !nextForm.faixa_atraso_final ||
  !nextForm.orcamento_disponivel
) {
  setStatus({
    type: "error",
    text: "A carteira selecionada não possui no banco os dados mínimos necessários (faixa de atraso e orçamento disponível).",
  });
  return;
}


  setForm(nextForm);

  const context = buildContextFromForm(nextForm);

  if (!context.dias_uteis_restantes.length) {
    setStatus({
      type: "error",
      text: "Não há dias úteis restantes no mês para gerar a estratégia.",
    });
    return;
  }

  setIsGenerating(true);

  try {
    const draft = await createPlanejamento({
      nome: context.nome,
      carteira_id: context.carteira_id || null,
      carteira_nome: context.carteira_nome,
      faixa_atraso_inicial: context.faixa_atraso_inicial,
      faixa_atraso_final: context.faixa_atraso_final,
      valor_carteira: context.valor_carteira,
      orcamento_disponivel: context.orcamento_disponivel,
      status: "gerando",
      estrategia_selecionada_id: null,
      contexto_json: context,
      resultado_json: {},
      chat_json: [],
    });

    if (!draft) {
      throw new Error("Não foi possível criar o rascunho do planejamento.");
    }

    const result = await generatePlanningStrategies({
      action: "generate",
      ...context,
      history: [],
      usuario: user || undefined,
    });

    const updated = await updatePlanejamento(draft.id, {
      status: "gerado",
      resultado_json: result,
    });

    setSelectedPlanning(updated || draft);
    setGeneratedResult(result);
    setSelectedOptionId(result.estrategias[0]?.id || null);
    setChatMessages([]);
    setSelectedDate(
      result.estrategias[0]?.agenda[0]?.data || result.dias_uteis_restantes[0] || null,
    );
    setStatus({
      type: "success",
      text: "As 6 estratégias foram geradas com sucesso.",
    });

    await loadData();
  } catch (error) {
    console.error(error);
    setStatus({
      type: "error",
      text:
        error instanceof Error
          ? error.message
          : "Não foi possível gerar as estratégias agora.",
    });
  } finally {
    setIsGenerating(false);
  }
}

function getFirstNumber(source: Record<string, unknown>, keys: string[]) {
  for (const key of keys) {
    const value = source[key];

    if (value === null || value === undefined || value === "") {
      continue;
    }

    if (typeof value === "number" && Number.isFinite(value)) {
      return value;
    }

    if (typeof value === "string") {
      const parsed = Number(value.replace(/\./g, "").replace(",", "."));
      if (Number.isFinite(parsed)) {
        return parsed;
      }
    }
  }

  return null;
}

function getFirstString(source: Record<string, unknown>, keys: string[]) {
  for (const key of keys) {
    const value = source[key];
    if (value === null || value === undefined || value === "") continue;
    return String(value);
  }

  return "";
}

  async function handleSendChat() {
    if (!chatInput.trim() || !generatedResult || !selectedPlanning) return;

    const nextHistory: PlanningChatMessage[] = [
      ...chatMessages,
      {
        role: "user",
        content: chatInput.trim(),
        created_at: new Date().toISOString(),
      },
    ];

    setChatMessages(nextHistory);
    setChatInput("");
    setIsRefining(true);
    setStatus(null);

    try {
      const context = buildContextFromForm(form);

      const refined = await refinePlanningStrategies({
        action: "refine",
        ...context,
        history: nextHistory,
        estrategias_atuais: generatedResult.estrategias,
        usuario: user || undefined,
      });

      const assistantMessage: PlanningChatMessage = {
        role: "assistant",
        content: "Atualizei as 6 estratégias com base no seu pedido.",
        created_at: new Date().toISOString(),
      };

      const finalChat = [...nextHistory, assistantMessage];

      const updated = await updatePlanejamento(selectedPlanning.id, {
        resultado_json: refined,
        chat_json: finalChat,
      });

      setGeneratedResult(refined);
      setChatMessages(finalChat);
      setSelectedPlanning(updated || selectedPlanning);
      setSelectedOptionId(refined.estrategias[0]?.id || selectedOptionId);
      setSelectedDate(refined.estrategias[0]?.agenda[0]?.data || selectedDate);
      setStatus({
        type: "success",
        text: "Estratégias refinadas com sucesso.",
      });

      await loadData();
    } catch (error) {
      console.error(error);
      setStatus({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Não foi possível refinar as estratégias agora.",
      });
    } finally {
      setIsRefining(false);
    }
  }

  async function handleSelectStrategy(strategy: PlanningStrategy) {
    if (!selectedPlanning || !generatedResult) return;

    setIsSavingSelection(true);
    setStatus(null);

    try {
      const updated = await updatePlanejamento(selectedPlanning.id, {
        status: "definida",
        estrategia_selecionada_id: strategy.id,
        resultado_json: generatedResult,
        chat_json: chatMessages,
      });

      setStatus({
        type: "success",
        text: "Estratégia definida com sucesso.",
      });

      await loadData();

      if (updated) {
        setSelectedPlanning(updated);
      }

      handleBackToList();
    } catch (error) {
      console.error(error);
      setStatus({
        type: "error",
        text: "Não foi possível salvar a estratégia escolhida.",
      });
    } finally {
      setIsSavingSelection(false);
    }
  }

  function handleOpenDetails(planning: PlanningRecord) {
    const result = normalizePlanningResult(planning.resultado_json);
    const targetStrategy = result?.estrategias.find(
      (item) => item.id === planning.estrategia_selecionada_id,
    );

    setSelectedPlanning(planning);
    setSelectedDate(targetStrategy?.agenda[0]?.data || result?.dias_uteis_restantes[0] || null);
    setMode("details");
    setStatus(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Planejamento Estratégico</h1>
          <p className="text-sm text-[#A7A7B0]">
            Gere 6 opções com GPT, refine no chat e salve a estratégia final da carteira.
          </p>
        </div>

        <div className="flex gap-2">
          {mode !== "list" && (
            <Button
              variant="outline"
              className="bg-[#1F1F22] border-[#3A3A42] text-[#F5F5F5]"
              onClick={handleBackToList}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          )}

          {mode === "list" && (
            <Button
              className="bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]"
              onClick={handleNewPlanning}
            >
              <Plus className="w-4 h-4 mr-2" />
              Nova Estratégia
            </Button>
          )}
        </div>
      </div>

      {status && (
        <div
          className={`rounded-lg border px-4 py-3 text-sm ${
            status.type === "success"
              ? "border-[#22C55E]/30 bg-[#22C55E]/10 text-[#86EFAC]"
              : "border-[#EF4444]/30 bg-[#EF4444]/10 text-[#FCA5A5]"
          }`}
        >
          {status.text}
        </div>
      )}

      {mode === "list" && (
        <>
          {isLoading ? (
            <Card className="bg-[#1F1F22] border-[#3A3A42]">
              <CardContent className="py-10 flex items-center justify-center gap-3 text-[#A7A7B0]">
                <Loader2 className="w-5 h-5 animate-spin" />
                Carregando planejamentos...
              </CardContent>
            </Card>
          ) : planejamentos.length === 0 ? (
            <Card className="bg-[#1F1F22] border-[#3A3A42]">
              <CardContent className="py-10 text-center space-y-3">
                <Target className="w-10 h-10 mx-auto text-[#F5C400]" />
                <div>
                  <p className="text-[#F5F5F5] font-medium">Nenhum planejamento criado ainda</p>
                  <p className="text-sm text-[#A7A7B0]">
                    Gere a primeira estratégia da carteira para começar.
                  </p>
                </div>
                <Button
                  className="bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]"
                  onClick={handleNewPlanning}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Nova Estratégia
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {planejamentos.map((planning) => {
                const result = normalizePlanningResult(planning.resultado_json);
                const selected = result?.estrategias.find(
                  (item) => item.id === planning.estrategia_selecionada_id,
                );

                return (
                  <Card
                    key={planning.id}
                    className="bg-[#1F1F22] border-[#3A3A42] hover:border-[#F5C400]/30 transition-all"
                  >
                    <CardHeader className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <CardTitle className="text-[#F5F5F5]">{planning.nome}</CardTitle>
                          <p className="text-sm text-[#A7A7B0] mt-1">
                            {planning.carteira_nome || "Carteira não informada"}
                          </p>
                        </div>

                        <Badge
                          variant="outline"
                          className={
                            planning.status === "definida"
                              ? "bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]"
                              : planning.status === "gerado"
                              ? "bg-[#3B82F6]/10 border-[#3B82F6]/20 text-[#93C5FD]"
                              : "bg-[#F59E0B]/10 border-[#F59E0B]/20 text-[#F59E0B]"
                          }
                        >
                          {planning.status}
                        </Badge>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-lg bg-[#2B2B31] p-3">
                          <p className="text-xs text-[#A7A7B0] mb-1">Faixa</p>
                          <p className="text-sm text-[#F5F5F5]">
                            {planning.faixa_atraso_inicial ?? "-"} a {planning.faixa_atraso_final ?? "-"} dias
                          </p>
                        </div>

                        <div className="rounded-lg bg-[#2B2B31] p-3">
                          <p className="text-xs text-[#A7A7B0] mb-1">Orçamento</p>
                          <p className="text-sm text-[#F5C400]">
                            {formatCurrency(planning.orcamento_disponivel)}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-lg bg-[#161618] border border-[#3A3A42] p-3">
                        <p className="text-xs text-[#A7A7B0] mb-1">Estratégia escolhida</p>
                        <p className="text-sm text-[#F5F5F5]">
                          {selected?.titulo || "Ainda não definida"}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-xs text-[#A7A7B0] pt-1">
                        <span>Gerado em {formatDateBR(planning.created_at?.slice(0, 10))}</span>
                        <span>{result?.estrategias?.length || 0} opções</span>
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Button
                          variant="outline"
                          className="flex-1 bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]"
                          onClick={() => handleOpenDetails(planning)}
                          disabled={!planning.estrategia_selecionada_id}
                        >
                          <CalendarDays className="w-4 h-4 mr-2" />
                          Ver Detalhes
                        </Button>

                        <Button
                          variant="outline"
                          className="bg-[#2B2B31] border-[#3A3A42] text-[#F5C400]"
                          onClick={() => {
                            const resultData = normalizePlanningResult(planning.resultado_json);
                            const contexto = planning.contexto_json as Partial<PlanningContextPayload>;

                            setForm({
                              nome: planning.nome || "",
                              carteira_id: planning.carteira_id || "",
                              carteira_nome: planning.carteira_nome || String(contexto.carteira_nome || ""),
                              faixa_atraso_inicial: String(planning.faixa_atraso_inicial ?? contexto.faixa_atraso_inicial ?? ""),
                              faixa_atraso_final: String(planning.faixa_atraso_final ?? contexto.faixa_atraso_final ?? ""),
                              valor_carteira: String(planning.valor_carteira ?? contexto.valor_carteira ?? ""),
                              orcamento_disponivel: String(planning.orcamento_disponivel ?? contexto.orcamento_disponivel ?? ""),
                              objetivo: String(contexto.objetivo || ""),
                              observacoes: String(contexto.observacoes || ""),
                            });
                            setGeneratedResult(resultData);
                            setChatMessages(normalizeChat(planning.chat_json));
                            setSelectedPlanning(planning);
                            setSelectedOptionId(
                              planning.estrategia_selecionada_id || resultData?.estrategias[0]?.id || null,
                            );
                            setSelectedDate(
                              resultData?.estrategias[0]?.agenda[0]?.data ||
                                resultData?.dias_uteis_restantes[0] ||
                                null,
                            );
                            setMode("create");
                          }}
                        >
                          Reabrir
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </>
      )}

      {mode === "create" && (
        <div className="grid grid-cols-1 xl:grid-cols-[420px_1fr] gap-6">
          <Card className="bg-[#1F1F22] border-[#3A3A42]">
            <CardHeader>
              <CardTitle className="text-[#F5F5F5]">Criar Estratégia</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div>
                <Label className="text-[#F5F5F5]">Nome da estratégia</Label>
                <Input
                  className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]"
                  value={form.nome}
                  onChange={(e) => updateFormField("nome", e.target.value)}
                  placeholder="Ex.: Carteira Varejo 91-120"
                />
              </div>

              <div>
                <Label className="text-[#F5F5F5]">Carteira cadastrada</Label>
                <Select
                  value={form.carteira_id}
                  onValueChange={(value) => applySelectedCarteira(value)}
                >
                  <SelectTrigger className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
                    <SelectValue placeholder="Selecione uma carteira" />
                  </SelectTrigger>
                  <SelectContent>
                    {carteiras.map((carteira) => (
                      <SelectItem key={carteira.id} value={carteira.id}>
                        {carteira.nome}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-[#F5F5F5]">Nome da carteira</Label>
                <Input
                  className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]"
                  value={form.carteira_nome}
                  onChange={(e) => updateFormField("carteira_nome", e.target.value)}
                  placeholder="Caso não exista select real, informe manualmente"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-[#161618] border border-[#3A3A42] p-3">
                  <p className="text-xs text-[#A7A7B0] mb-1">Faixa de atraso</p>
                  <p className="text-sm text-[#F5F5F5]">
                    {form.faixa_atraso_inicial || "-"} a {form.faixa_atraso_final || "-"} dias
                  </p>
                </div>

                <div className="rounded-lg bg-[#161618] border border-[#3A3A42] p-3">
                  <p className="text-xs text-[#A7A7B0] mb-1">Valor da carteira</p>
                  <p className="text-sm text-[#F5C400]">
                    {formatCurrency(Number(form.valor_carteira || 0))}
                  </p>
                </div>

                <div className="rounded-lg bg-[#161618] border border-[#3A3A42] p-3 col-span-2">
                  <p className="text-xs text-[#A7A7B0] mb-1">Orçamento disponível</p>
                  <p className="text-sm text-[#F5C400]">
                    {formatCurrency(Number(form.orcamento_disponivel || 0))}
                  </p>
                </div>
              </div>
              <div>
                <Label className="text-[#F5F5F5]">Objetivo</Label>
                <Input
                  className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]"
                  value={form.objetivo}
                  onChange={(e) => updateFormField("objetivo", e.target.value)}
                  placeholder="Ex.: maximizar acordos com baixo custo"
                />
              </div>

              <div>
                <Label className="text-[#F5F5F5]">Observações</Label>
                <Textarea
                  className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5] min-h-[120px]"
                  value={form.observacoes}
                  onChange={(e) => updateFormField("observacoes", e.target.value)}
                  placeholder="Ex.: priorizar WhatsApp, concentrar nos últimos 10 dias úteis..."
                />
              </div>

              <div className="rounded-lg bg-[#161618] border border-[#3A3A42] p-3">
                <p className="text-xs text-[#A7A7B0] mb-1">Dias úteis restantes do mês</p>
                <p className="text-sm text-[#F5F5F5]">
                  {getRemainingBusinessDays().length} dias úteis considerados no MVP.
                </p>
              </div>

              <Button
                className="w-full bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]"
                onClick={handleGenerate}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Gerando 6 estratégias...
                  </>
                ) : (
                  <>
                    <WandSparkles className="w-4 h-4 mr-2" />
                    Gerar 6 estratégias com GPT
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {!generatedResult ? (
              <Card className="bg-[#1F1F22] border-[#3A3A42]">
                <CardContent className="py-12 text-center space-y-3">
                  <WandSparkles className="w-10 h-10 mx-auto text-[#F5C400]" />
                  <div>
                    <p className="text-[#F5F5F5] font-medium">Aguardando geração</p>
                    <p className="text-sm text-[#A7A7B0]">
                      Preencha os dados da carteira e gere as 6 estratégias.
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                <div className="grid grid-cols-1 2xl:grid-cols-[1fr_360px] gap-6">
                  <div className="space-y-4">
                    <Card className="bg-[#1F1F22] border-[#3A3A42]">
                      <CardHeader>
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <CardTitle className="text-[#F5F5F5]">
                              {generatedResult.strategy_set_name}
                            </CardTitle>
                            <p className="text-sm text-[#A7A7B0] mt-1">
                              {generatedResult.carteira_nome || form.carteira_nome}
                            </p>
                          </div>

                          <Badge
                            variant="outline"
                            className="bg-[#3B82F6]/10 border-[#3B82F6]/20 text-[#93C5FD]"
                          >
                            {generatedResult.estrategias.length} opções
                          </Badge>
                        </div>
                      </CardHeader>
                    </Card>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {generatedResult.estrategias.map((strategy) => {
                        const isSelected = selectedOptionId === strategy.id;

                        return (
                          <Card
                            key={strategy.id}
                            className={`border transition-all ${
                              isSelected
                                ? "bg-[#1F1F22] border-[#F5C400]"
                                : "bg-[#1F1F22] border-[#3A3A42]"
                            }`}
                          >
                            <CardHeader className="space-y-3">
                              <div className="flex items-start justify-between gap-3">
                                <CardTitle className="text-[#F5F5F5] text-base">
                                  {strategy.titulo}
                                </CardTitle>

                                {isSelected && (
                                  <Badge
                                    variant="outline"
                                    className="bg-[#F5C400]/10 border-[#F5C400]/20 text-[#F5C400]"
                                  >
                                    selecionada
                                  </Badge>
                                )}
                              </div>

                              <p className="text-sm text-[#A7A7B0]">{strategy.resumo}</p>
                            </CardHeader>

                            <CardContent className="space-y-4">
                              <div>
                                <p className="text-xs text-[#A7A7B0] mb-1">Racional</p>
                                <p className="text-sm text-[#F5F5F5]">{strategy.racional}</p>
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                {Object.entries(strategy.kpis || {}).map(([key, value]) => (
                                  <div key={key} className="rounded-lg bg-[#2B2B31] p-3">
                                    <p className="text-[11px] uppercase tracking-wide text-[#A7A7B0] mb-1">
                                      {key}
                                    </p>
                                    <p className="text-sm text-[#F5C400] font-medium">
                                      {String(value)}
                                    </p>
                                  </div>
                                ))}
                              </div>

                              <div className="rounded-lg bg-[#161618] border border-[#3A3A42] p-3">
                                <p className="text-xs text-[#A7A7B0] mb-1">Primeira ação</p>
                                <p className="text-sm text-[#F5F5F5]">
                                  {strategy.agenda[0]?.acao || "Sem agenda"}
                                </p>
                                <p className="text-xs text-[#A7A7B0] mt-1">
                                  {strategy.agenda[0]?.data ? formatDateBR(strategy.agenda[0].data) : "-"}
                                </p>
                              </div>

                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  className="flex-1 bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]"
                                  onClick={() => {
                                    setSelectedOptionId(strategy.id);
                                    setSelectedDate(strategy.agenda[0]?.data || null);
                                  }}
                                >
                                  Ver opção
                                </Button>

                                <Button
                                  className="bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]"
                                  onClick={() => handleSelectStrategy(strategy)}
                                  disabled={isSavingSelection}
                                >
                                  {isSavingSelection ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                  ) : (
                                    <>
                                      <CheckCircle2 className="w-4 h-4 mr-2" />
                                      Selecionar
                                    </>
                                  )}
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </div>

                  <Card className="bg-[#1F1F22] border-[#3A3A42]">
                    <CardHeader>
                      <CardTitle className="text-[#F5F5F5] flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-[#F5C400]" />
                        Refinar com GPT
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="rounded-lg bg-[#161618] border border-[#3A3A42] p-3 h-[360px] overflow-y-auto space-y-3">
                        {chatMessages.length === 0 ? (
                          <p className="text-sm text-[#A7A7B0]">
                            Ex.: “quero algo mais agressivo”, “reduz o custo diário”,
                            “prioriza WhatsApp e voz”.
                          </p>
                        ) : (
                          chatMessages.map((message, index) => (
                            <div
                              key={`${message.role}-${index}`}
                              className={`rounded-lg px-3 py-2 text-sm ${
                                message.role === "user"
                                  ? "bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#DBEAFE]"
                                  : "bg-[#2B2B31] border border-[#3A3A42] text-[#F5F5F5]"
                              }`}
                            >
                              <p className="text-[11px] uppercase tracking-wide mb-1 opacity-70">
                                {message.role === "user" ? "Você" : "GPT"}
                              </p>
                              <p>{message.content}</p>
                            </div>
                          ))
                        )}
                      </div>

                      <div className="space-y-2">
                        <Textarea
                          className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5] min-h-[120px]"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          placeholder="Descreva como você quer ajustar as estratégias..."
                        />

                        <Button
                          className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white"
                          onClick={handleSendChat}
                          disabled={isRefining || !chatInput.trim()}
                        >
                          {isRefining ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Refinando estratégias...
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4 mr-2" />
                              Refinar opções
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {selectedStrategy && (
                  <Card className="bg-[#1F1F22] border-[#3A3A42]">
                    <CardHeader>
                      <CardTitle className="text-[#F5F5F5]">
                        Prévia do calendário da opção selecionada
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="grid grid-cols-1 xl:grid-cols-[360px_1fr] gap-6">
                      <div className="rounded-lg border border-[#3A3A42] bg-[#161618] p-3">
                        <Calendar
                          mode="single"
                          selected={fromIsoDate(selectedDate || undefined)}
                          onSelect={(date) => {
                            if (!date) return;
                            setSelectedDate(toIsoDate(date));
                          }}
                          disabled={(date) => {
                            const iso = toIsoDate(date);
                            return !selectedStrategy.agenda.some((item) => item.data === iso);
                          }}
                          className="text-[#F5F5F5]"
                        />
                      </div>

                      <div className="rounded-lg border border-[#3A3A42] bg-[#161618] p-4">
                        {selectedDate ? (
                          (() => {
                            const agendaItem =
                              selectedStrategy.agenda.find((item) => item.data === selectedDate) || null;

                            if (!agendaItem) {
                              return (
                                <p className="text-sm text-[#A7A7B0]">
                                  Nenhuma ação cadastrada para o dia selecionado.
                                </p>
                              );
                            }

                            return (
                              <div className="space-y-4">
                                <div>
                                  <p className="text-xs text-[#A7A7B0] mb-1">Data</p>
                                  <p className="text-[#F5F5F5] font-medium">
                                    {formatDateBR(agendaItem.data)}
                                  </p>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                  <div className="rounded-lg bg-[#2B2B31] p-3">
                                    <p className="text-xs text-[#A7A7B0] mb-1">Objetivo</p>
                                    <p className="text-sm text-[#F5F5F5]">{agendaItem.objetivo}</p>
                                  </div>

                                  <div className="rounded-lg bg-[#2B2B31] p-3">
                                    <p className="text-xs text-[#A7A7B0] mb-1">Canal</p>
                                    <p className="text-sm text-[#F5C400]">{agendaItem.canal}</p>
                                  </div>
                                </div>

                                <div>
                                  <p className="text-xs text-[#A7A7B0] mb-1">Ação</p>
                                  <p className="text-sm text-[#F5F5F5]">{agendaItem.acao}</p>
                                </div>

                                <div>
                                  <p className="text-xs text-[#A7A7B0] mb-1">Verba sugerida</p>
                                  <p className="text-sm text-[#F5C400]">
                                    {formatCurrency(agendaItem.verba_sugerida)}
                                  </p>
                                </div>

                                {agendaItem.meta && (
                                  <div>
                                    <p className="text-xs text-[#A7A7B0] mb-1">Meta</p>
                                    <p className="text-sm text-[#F5F5F5]">{agendaItem.meta}</p>
                                  </div>
                                )}

                                <div>
                                  <p className="text-xs text-[#A7A7B0] mb-1">Detalhes</p>
                                  <p className="text-sm text-[#F5F5F5] leading-relaxed">
                                    {agendaItem.detalhes}
                                  </p>
                                </div>
                              </div>
                            );
                          })()
                        ) : (
                          <p className="text-sm text-[#A7A7B0]">
                            Selecione um dia para visualizar a ação planejada.
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {mode === "details" && (
        <Card className="bg-[#1F1F22] border-[#3A3A42]">
          <CardHeader>
            <div className="flex flex-col gap-2">
              <CardTitle className="text-[#F5F5F5]">
                {selectedPlanning?.nome || "Detalhes da estratégia"}
              </CardTitle>
              <p className="text-sm text-[#A7A7B0]">
                {selectedPlanning?.carteira_nome || "-"}
              </p>
            </div>
          </CardHeader>

          <CardContent>
            {!detailStrategy ? (
              <div className="rounded-lg border border-[#3A3A42] bg-[#161618] p-6 text-sm text-[#A7A7B0]">
                Nenhuma estratégia selecionada para esse planejamento.
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div className="rounded-lg bg-[#161618] border border-[#3A3A42] p-4 lg:col-span-2">
                    <p className="text-xs text-[#A7A7B0] mb-1">Estratégia definida</p>
                    <p className="text-[#F5F5F5] font-medium">{detailStrategy.titulo}</p>
                    <p className="text-sm text-[#A7A7B0] mt-2">{detailStrategy.resumo}</p>
                  </div>

                  <div className="rounded-lg bg-[#161618] border border-[#3A3A42] p-4">
                    <p className="text-xs text-[#A7A7B0] mb-2">KPIs previstos</p>
                    <div className="space-y-2">
                      {Object.entries(detailStrategy.kpis || {}).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between gap-3">
                          <span className="text-xs text-[#A7A7B0]">{key}</span>
                          <span className="text-sm text-[#F5C400]">{String(value)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-[360px_1fr] gap-6">
                  <div className="rounded-lg border border-[#3A3A42] bg-[#161618] p-3">
                    <Calendar
                      mode="single"
                      selected={fromIsoDate(selectedDate || undefined)}
                      onSelect={(date) => {
                        if (!date) return;
                        setSelectedDate(toIsoDate(date));
                      }}
                      disabled={(date) => {
                        const iso = toIsoDate(date);
                        return !detailStrategy.agenda.some((item) => item.data === iso);
                      }}
                      className="text-[#F5F5F5]"
                    />
                  </div>

                  <div className="rounded-lg border border-[#3A3A42] bg-[#161618] p-4">
  {detailAgendaByDate ? (
    <div className="space-y-4">
      <div>
        <p className="text-xs text-[#A7A7B0] mb-1">Data</p>
        <p className="text-[#F5F5F5] font-medium">
          {formatDateBR(detailAgendaByDate.data)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-[#2B2B31] p-3">
          <p className="text-xs text-[#A7A7B0] mb-1">Objetivo</p>
          <p className="text-sm text-[#F5F5F5]">
            {detailAgendaByDate.objetivo}
          </p>
        </div>

        <div className="rounded-lg bg-[#2B2B31] p-3">
          <p className="text-xs text-[#A7A7B0] mb-1">Canal</p>
          <p className="text-sm text-[#F5C400]">
            {detailAgendaByDate.canal}
          </p>
        </div>
      </div>

      <div>
        <p className="text-xs text-[#A7A7B0] mb-1">Ação</p>
        <p className="text-sm text-[#F5F5F5]">{detailAgendaByDate.acao}</p>
      </div>

      <div>
        <p className="text-xs text-[#A7A7B0] mb-1">Verba sugerida</p>
        <p className="text-sm text-[#F5C400]">
          {formatCurrency(detailAgendaByDate.verba_sugerida)}
        </p>
      </div>

      {detailAgendaByDate.meta && (
        <div>
          <p className="text-xs text-[#A7A7B0] mb-1">Meta</p>
          <p className="text-sm text-[#F5F5F5]">{detailAgendaByDate.meta}</p>
        </div>
      )}

      <div>
        <p className="text-xs text-[#A7A7B0] mb-1">Detalhes</p>
        <p className="text-sm text-[#F5F5F5] leading-relaxed">
          {detailAgendaByDate.detalhes}
        </p>
      </div>
    </div>
  ) : (
    <p className="text-sm text-[#A7A7B0]">
      Selecione um dia do calendário para visualizar a estratégia daquele dia.
    </p>
  )}
</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
  }
