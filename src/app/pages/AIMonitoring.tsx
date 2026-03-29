import { Bot, TrendingUp, Users, MessageSquare, Clock, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

const aiAgents = [
  {
    id: 1,
    name: "IA Cobrança Fast",
    status: "ativa",
    successRate: 35,
    volume: 1240,
    valueNegotiated: "R$ 450.320",
    transferRate: 12,
    responseTime: "8s",
    channel: "WhatsApp",
  },
  {
    id: 2,
    name: "IA Negociação Plus",
    status: "ativa",
    successRate: 31,
    volume: 890,
    valueNegotiated: "R$ 320.150",
    transferRate: 15,
    responseTime: "12s",
    channel: "WhatsApp",
  },
  {
    id: 3,
    name: "IA Preventiva",
    status: "ativa",
    successRate: 28,
    volume: 650,
    valueNegotiated: "R$ 180.900",
    transferRate: 9,
    responseTime: "6s",
    channel: "SMS",
  },
  {
    id: 4,
    name: "IA Renegociação",
    status: "teste",
    successRate: 24,
    volume: 420,
    valueNegotiated: "R$ 95.400",
    transferRate: 18,
    responseTime: "10s",
    channel: "Email",
  },
];

export function AIMonitoring() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">IA Autoatendimento</h1>
        <p className="text-sm text-[#A7A7B0]">
          Monitoramento e supervisão de agentes de IA autônomos
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-[#1F1F22] border-[#3A3A42]">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-[#F5C400]/10 border border-[#F5C400]/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-[#F5C400]" />
              </div>
              <div>
                <p className="text-sm text-[#A7A7B0]">IAs Ativas</p>
                <p className="text-2xl font-bold text-[#F5F5F5]">3</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1F1F22] border-[#3A3A42]">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-[#22C55E]/10 border border-[#22C55E]/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#22C55E]" />
              </div>
              <div>
                <p className="text-sm text-[#A7A7B0]">Taxa Média Sucesso</p>
                <p className="text-2xl font-bold text-[#F5F5F5]">31.3%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1F1F22] border-[#3A3A42]">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/20 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-[#3B82F6]" />
              </div>
              <div>
                <p className="text-sm text-[#A7A7B0]">Total Atendimentos</p>
                <p className="text-2xl font-bold text-[#F5F5F5]">3.200</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1F1F22] border-[#3A3A42]">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-[#F59E0B]" />
              </div>
              <div>
                <p className="text-sm text-[#A7A7B0]">Taxa Transferência</p>
                <p className="text-2xl font-bold text-[#F5F5F5]">13.5%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Agents List */}
      <Tabs defaultValue="cards" className="space-y-4">
        <TabsList className="bg-[#2B2B31] border border-[#3A3A42]">
          <TabsTrigger value="cards">Cards</TabsTrigger>
          <TabsTrigger value="table">Tabela</TabsTrigger>
        </TabsList>

        <TabsContent value="cards" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {aiAgents.map((agent) => (
              <Card key={agent.id} className="bg-[#1F1F22] border-[#3A3A42]">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#F5C400]/20 to-[#22C55E]/20 flex items-center justify-center">
                        <Bot className="w-6 h-6 text-[#F5C400]" />
                      </div>
                      <div>
                        <CardTitle className="text-[#F5F5F5] mb-1">{agent.name}</CardTitle>
                        <Badge
                          variant="outline"
                          className={
                            agent.status === "ativa"
                              ? "bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]"
                              : "bg-[#F59E0B]/10 border-[#F59E0B]/20 text-[#F59E0B]"
                          }
                        >
                          {agent.status}
                        </Badge>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-[#A7A7B0] hover:text-[#F5C400]">
                      Detalhes
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-[#A7A7B0] mb-1">Taxa de Sucesso</p>
                      <p className="text-lg font-semibold text-[#22C55E]">{agent.successRate}%</p>
                      <Progress value={agent.successRate} className="h-1.5 mt-2" />
                    </div>
                    <div>
                      <p className="text-xs text-[#A7A7B0] mb-1">Volume</p>
                      <p className="text-lg font-semibold text-[#F5F5F5]">{agent.volume}</p>
                      <p className="text-xs text-[#A7A7B0] mt-1">atendimentos</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-3 border-t border-[#3A3A42]">
                    <div>
                      <p className="text-xs text-[#A7A7B0] mb-1">Valor Negociado</p>
                      <p className="text-sm font-medium text-[#F5C400]">{agent.valueNegotiated}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#A7A7B0] mb-1">Transferência</p>
                      <p className="text-sm font-medium text-[#F5F5F5]">{agent.transferRate}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#A7A7B0] mb-1">Resposta Média</p>
                      <p className="text-sm font-medium text-[#F5F5F5]">{agent.responseTime}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#3A3A42]">
                    <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#A7A7B0]">
                      {agent.channel}
                    </Badge>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
                        Pausar
                      </Button>
                      <Button variant="outline" size="sm" className="bg-[#2B2B31] border-[#3A3A42] text-[#F5C400]">
                        Configurar
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="table">
          <Card className="bg-[#1F1F22] border-[#3A3A42]">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-[#3A3A42]">
                    <tr>
                      <th className="text-left p-4 text-sm font-medium text-[#A7A7B0]">Nome</th>
                      <th className="text-left p-4 text-sm font-medium text-[#A7A7B0]">Status</th>
                      <th className="text-left p-4 text-sm font-medium text-[#A7A7B0]">Taxa Sucesso</th>
                      <th className="text-left p-4 text-sm font-medium text-[#A7A7B0]">Volume</th>
                      <th className="text-left p-4 text-sm font-medium text-[#A7A7B0]">Valor Negociado</th>
                      <th className="text-left p-4 text-sm font-medium text-[#A7A7B0]">Canal</th>
                      <th className="text-right p-4 text-sm font-medium text-[#A7A7B0]">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {aiAgents.map((agent, index) => (
                      <tr key={agent.id} className={index !== aiAgents.length - 1 ? "border-b border-[#3A3A42]" : ""}>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <Bot className="w-5 h-5 text-[#F5C400]" />
                            <span className="text-sm text-[#F5F5F5]">{agent.name}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge
                            variant="outline"
                            className={
                              agent.status === "ativa"
                                ? "bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]"
                                : "bg-[#F59E0B]/10 border-[#F59E0B]/20 text-[#F59E0B]"
                            }
                          >
                            {agent.status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <span className="text-sm text-[#22C55E] font-medium">{agent.successRate}%</span>
                        </td>
                        <td className="p-4">
                          <span className="text-sm text-[#F5F5F5]">{agent.volume}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-sm text-[#F5C400]">{agent.valueNegotiated}</span>
                        </td>
                        <td className="p-4">
                          <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#A7A7B0]">
                            {agent.channel}
                          </Badge>
                        </td>
                        <td className="p-4 text-right">
                          <Button variant="ghost" size="sm" className="text-[#A7A7B0] hover:text-[#F5C400]">
                            Ver Mais
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
