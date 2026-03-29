import { useMemo, useState } from "react";
import { Workflow, Save, Play, History, CheckCircle2, AlertCircle, Globe, Database } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { integrationConfig, triggerCopilotWebhook } from "../lib/integrations";
import { getCurrentUser } from "../lib/session";

export function PromptN8N() {
  const user = getCurrentUser();
  const [automationName, setAutomationName] = useState("IA Cobrança Automática");
  const [objective, setObjective] = useState("Sugerir a melhor abordagem de cobrança com base no contexto do operador e do cliente.");
  const [prompt, setPrompt] = useState(`Você é um assistente de cobrança especializado em negociação empática.\n\nSeu objetivo é:\n- Identificar a melhor abordagem com base no perfil do cliente\n- Sugerir opções de parcelamento adequadas\n- Manter tom profissional e empático\n- Respeitar políticas de compliance\n\nRegras:\n- Nunca oferecer desconto superior a 30%\n- Sempre registrar compromissos de pagamento\n- Escalar casos com risco alto para supervisor`);
  const [testMessage, setTestMessage] = useState("Cliente com 45 dias de atraso pedindo parcelamento em 6x.");
  const [testResponse, setTestResponse] = useState("");
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const validation = useMemo(() => {
    const promptLength = prompt.trim().length;
    const clarity = Math.min(99, Math.max(70, Math.round(promptLength / 8)));
    const objectiveScore = objective.trim().length > 40 ? 96 : 79;
    const safety = /desconto superior a 30%|compliance/i.test(prompt) ? 98 : 81;
    return { clarity, objectiveScore, safety };
  }, [objective, prompt]);

  const handleTest = async () => {
    setIsTesting(true);
    setStatus(null);

    try {
      const reply = await triggerCopilotWebhook({
        message: testMessage,
        history: [{ role: "user", content: testMessage }],
        usuario: user || undefined,
        cliente: {
          carteira: user?.carteira || null,
          automacao: automationName,
          objetivo: objective,
          prompt,
        },
      });

      setTestResponse(reply);
      setStatus({ type: "success", text: "Webhook do n8n respondeu ao teste com sucesso." });
    } catch {
      setStatus({ type: "error", text: "Não foi possível validar o webhook agora." });
      setTestResponse("");
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Prompt Operacional n8n</h1>
          <p className="text-sm text-[#A7A7B0]">A página agora mostra a conexão configurada e permite testar o webhook em tempo real.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-[#1F1F22] border-[#3A3A42] text-[#F5F5F5]">
            <History className="w-4 h-4 mr-2" />
            Histórico
          </Button>
          <Button className="bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]">
            <Save className="w-4 h-4 mr-2" />
            Salvar Prompt
          </Button>
        </div>
      </div>

      {status && (
        <div
          className={`flex items-start gap-3 rounded-lg border px-4 py-3 ${
            status.type === "success"
              ? "border-[#22C55E]/30 bg-[#22C55E]/10 text-[#86EFAC]"
              : "border-[#EF4444]/30 bg-[#EF4444]/10 text-[#FCA5A5]"
          }`}
        >
          {status.type === "success" ? <CheckCircle2 className="w-4 h-4 mt-0.5" /> : <AlertCircle className="w-4 h-4 mt-0.5" />}
          <p className="text-sm">{status.text}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-[#1F1F22] border-[#3A3A42]">
            <CardHeader>
              <CardTitle className="text-[#F5F5F5]">Configuração do Prompt</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-[#F5F5F5]">Nome da Automação</Label>
                <Input className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]" value={automationName} onChange={(e) => setAutomationName(e.target.value)} />
              </div>

              <div>
                <Label className="text-[#F5F5F5]">Objetivo</Label>
                <Input className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]" value={objective} onChange={(e) => setObjective(e.target.value)} />
              </div>

              <div>
                <Label className="text-[#F5F5F5]">Instruções de Sistema</Label>
                <Textarea className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5] min-h-[220px] font-mono text-sm" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1F1F22] border-[#3A3A42]">
            <CardHeader>
              <CardTitle className="text-[#F5F5F5]">Teste do webhook</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-[#F5F5F5]">Mensagem de teste</Label>
                <Textarea className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5] min-h-[120px]" value={testMessage} onChange={(e) => setTestMessage(e.target.value)} />
              </div>
              <Button onClick={handleTest} disabled={isTesting} className="bg-[#3B82F6] hover:bg-[#3B82F6]/80 text-white">
                <Play className="w-4 h-4 mr-2" />
                {isTesting ? "Testando..." : "Testar Prompt no n8n"}
              </Button>

              <div className="rounded-lg border border-[#3A3A42] bg-[#161618] p-4 min-h-[120px]">
                <p className="text-xs uppercase tracking-wide text-[#A7A7B0] mb-2">Resposta do webhook</p>
                <p className="text-sm text-[#F5F5F5] whitespace-pre-wrap">{testResponse || "Execute o teste para visualizar a resposta do n8n."}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-[#1F1F22] border-[#3A3A42]">
            <CardHeader>
              <CardTitle className="text-[#F5F5F5]">Validação</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-[#2B2B31] rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#A7A7B0]">Clareza</span>
                  <Badge variant="outline" className="bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]">{validation.clarity}%</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#A7A7B0]">Objetividade</span>
                  <Badge variant="outline" className="bg-[#3B82F6]/10 border-[#3B82F6]/20 text-[#93C5FD]">{validation.objectiveScore}%</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#A7A7B0]">Segurança</span>
                  <Badge variant="outline" className="bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]">{validation.safety}%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1F1F22] border-[#3A3A42]">
            <CardHeader>
              <CardTitle className="text-[#F5F5F5]">Conexões ativas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-lg bg-[#2B2B31] p-3">
                <div className="flex items-center gap-2 mb-2 text-[#F5F5F5]">
                  <Database className="w-4 h-4 text-[#22C55E]" />
                  <span className="text-sm font-medium">Supabase</span>
                </div>
                <p className="text-xs text-[#A7A7B0] break-all">{integrationConfig.supabaseUrl}</p>
              </div>
              <div className="rounded-lg bg-[#2B2B31] p-3">
                <div className="flex items-center gap-2 mb-2 text-[#F5F5F5]">
                  <Globe className="w-4 h-4 text-[#3B82F6]" />
                  <span className="text-sm font-medium">Webhook n8n</span>
                </div>
                <p className="text-xs text-[#A7A7B0] break-all">{integrationConfig.n8nWebhookUrl}</p>
              </div>
              <div className="rounded-lg bg-[#161618] border border-[#3A3A42] p-3">
                <p className="text-xs text-[#A7A7B0]">Variáveis recomendadas</p>
                <div className="mt-2 space-y-2">
                  {['{nome_cliente}', '{valor_contrato}', '{dias_atraso}', '{ultima_interacao}', '{score_cliente}', '{carteira_operador}'].map((item) => (
                    <div key={item} className="rounded bg-[#2B2B31] px-2 py-1 font-mono text-xs text-[#F5C400]">{item}</div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
