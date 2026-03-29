import { TrendingUp, TrendingDown, Users, Bot, DollarSign, Phone, AlertTriangle, Target, Clock, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const metricsData = [
  {
    title: "Valor Recuperado",
    value: "R$ 2.847.320",
    change: "+18.2%",
    trend: "up",
    icon: DollarSign,
    color: "#22C55E",
  },
  {
    title: "Taxa de Conversão",
    value: "34.8%",
    change: "+5.3%",
    trend: "up",
    icon: Target,
    color: "#F5C400",
  },
  {
    title: "Negociações Ativas",
    value: "1.834",
    change: "-2.1%",
    trend: "down",
    icon: Users,
    color: "#3B82F6",
  },
  {
    title: "Tempo Médio Resposta",
    value: "42s",
    change: "-12.4%",
    trend: "up",
    icon: Clock,
    color: "#F59E0B",
  },
];

const conversionData = [
  { month: "Jan", humano: 28, ia: 18 },
  { month: "Fev", humano: 31, ia: 22 },
  { month: "Mar", humano: 29, ia: 25 },
  { month: "Abr", humano: 33, ia: 28 },
  { month: "Mai", humano: 35, ia: 31 },
  { month: "Jun", humano: 34, ia: 33 },
];

const portfolioData = [
  { name: "Cobrança 30d", value: 450, color: "#F5C400" },
  { name: "Cobrança 60d", value: 280, color: "#22C55E" },
  { name: "Cobrança 90+", value: 320, color: "#3B82F6" },
  { name: "Renegociação", value: 180, color: "#F59E0B" },
];

const operatorRanking = [
  { name: "Ana Silva", conversao: 42, valor: 285000, badge: "top" },
  { name: "Carlos Mendes", conversao: 38, valor: 252000, badge: "top" },
  { name: "Mariana Costa", conversao: 36, valor: 241000, badge: "top" },
  { name: "Pedro Santos", conversao: 34, valor: 228000, badge: null },
  { name: "Juliana Alves", conversao: 32, valor: 215000, badge: null },
];

const aiRanking = [
  { name: "IA Cobrança Fast", conversao: 35, volume: 1240, status: "ativa" },
  { name: "IA Negociação Plus", conversao: 31, volume: 890, status: "ativa" },
  { name: "IA Preventiva", conversao: 28, volume: 650, status: "ativa" },
  { name: "IA Renegociação", conversao: 24, volume: 420, status: "teste" },
];

const criticalAlerts = [
  {
    type: "risco",
    message: "23 negociações com alta probabilidade de abandono",
    time: "Há 15 min",
  },
  {
    type: "meta",
    message: "Meta mensal atingida em 92%",
    time: "Há 1 hora",
  },
  {
    type: "ia",
    message: "IA Cobrança Fast: taxa de transferência acima do normal",
    time: "Há 2 horas",
  },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Dashboard Executivo</h1>
        <p className="text-sm text-[#A7A7B0]">
          Visão geral da operação de cobrança e negociação
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricsData.map((metric) => (
          <Card key={metric.title} className="bg-[#1F1F22] border-[#3A3A42]">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: `${metric.color}15`,
                    border: `1px solid ${metric.color}30`,
                  }}
                >
                  <metric.icon className="w-5 h-5" style={{ color: metric.color }} />
                </div>
                <Badge
                  variant="outline"
                  className={`${
                    metric.trend === "up"
                      ? "bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]"
                      : "bg-[#EF4444]/10 border-[#EF4444]/20 text-[#EF4444]"
                  }`}
                >
                  <span className="flex items-center gap-1">
                    {metric.trend === "up" ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {metric.change}
                  </span>
                </Badge>
              </div>
              <div>
                <p className="text-sm text-[#A7A7B0] mb-1">{metric.title}</p>
                <p className="text-2xl font-bold text-[#F5F5F5]">{metric.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversion Chart */}
        <Card className="bg-[#1F1F22] border-[#3A3A42]">
          <CardHeader>
            <CardTitle className="text-[#F5F5F5]">Taxa de Conversão - Últimos 6 Meses</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={conversionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#3A3A42" />
                <XAxis dataKey="month" stroke="#A7A7B0" />
                <YAxis stroke="#A7A7B0" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#2B2B31",
                    border: "1px solid #3A3A42",
                    borderRadius: "8px",
                    color: "#F5F5F5",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="humano"
                  stroke="#F5C400"
                  strokeWidth={2}
                  name="Operador Humano"
                />
                <Line
                  type="monotone"
                  dataKey="ia"
                  stroke="#22C55E"
                  strokeWidth={2}
                  name="IA Copilot"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Portfolio Distribution */}
        <Card className="bg-[#1F1F22] border-[#3A3A42]">
          <CardHeader>
            <CardTitle className="text-[#F5F5F5]">Distribuição por Carteira</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={portfolioData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {portfolioData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#2B2B31",
                    border: "1px solid #3A3A42",
                    borderRadius: "8px",
                    color: "#F5F5F5",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Rankings and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Operator Ranking */}
        <Card className="bg-[#1F1F22] border-[#3A3A42]">
          <CardHeader>
            <CardTitle className="text-[#F5F5F5] flex items-center gap-2">
              <Users className="w-5 h-5 text-[#F5C400]" />
              Top Operadores
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {operatorRanking.map((op, index) => (
              <div
                key={op.name}
                className="flex items-center justify-between p-3 bg-[#2B2B31] rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#F5C400] text-[#0A0A0A] flex items-center justify-center font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#F5F5F5]">{op.name}</p>
                    <p className="text-xs text-[#A7A7B0]">
                      R$ {(op.valor / 1000).toFixed(0)}k
                    </p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]"
                >
                  {op.conversao}%
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* AI Ranking */}
        <Card className="bg-[#1F1F22] border-[#3A3A42]">
          <CardHeader>
            <CardTitle className="text-[#F5F5F5] flex items-center gap-2">
              <Bot className="w-5 h-5 text-[#22C55E]" />
              Performance IAs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {aiRanking.map((ai) => (
              <div
                key={ai.name}
                className="p-3 bg-[#2B2B31] rounded-lg space-y-2"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-[#F5F5F5]">{ai.name}</p>
                  <Badge
                    variant="outline"
                    className={
                      ai.status === "ativa"
                        ? "bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]"
                        : "bg-[#F59E0B]/10 border-[#F59E0B]/20 text-[#F59E0B]"
                    }
                  >
                    {ai.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-[#A7A7B0]">
                  <span>{ai.volume} atendimentos</span>
                  <span className="text-[#F5C400]">{ai.conversao}% conversão</span>
                </div>
                <Progress value={ai.conversao} className="h-1.5" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Critical Alerts */}
        <Card className="bg-[#1F1F22] border-[#3A3A42]">
          <CardHeader>
            <CardTitle className="text-[#F5F5F5] flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#F59E0B]" />
              Alertas Críticos
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {criticalAlerts.map((alert, index) => (
              <div
                key={index}
                className="p-3 bg-[#2B2B31] border-l-2 border-[#F5C400] rounded-lg"
              >
                <p className="text-sm text-[#F5F5F5] mb-1">{alert.message}</p>
                <p className="text-xs text-[#A7A7B0]">{alert.time}</p>
              </div>
            ))}

            <div className="p-4 bg-gradient-to-r from-[#F5C400]/10 to-transparent border border-[#F5C400]/20 rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#F5C400] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-[#F5F5F5] mb-1">
                    Insight da IA
                  </p>
                  <p className="text-xs text-[#A7A7B0]">
                    Templates com tom empático apresentam 23% mais conversão em
                    clientes com atraso acima de 60 dias.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
