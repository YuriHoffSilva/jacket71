import { BarChart3, Download, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const performanceData = [
  { month: "Jan", operadores: 285, ia: 180 },
  { month: "Fev", operadores: 310, ia: 220 },
  { month: "Mar", operadores: 295, ia: 250 },
  { month: "Abr", operadores: 330, ia: 280 },
  { month: "Mai", operadores: 350, ia: 310 },
  { month: "Jun", operadores: 348, ia: 335 },
];

export function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Relatórios</h1>
          <p className="text-sm text-[#A7A7B0]">Análises e indicadores operacionais</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-[#1F1F22] border-[#3A3A42] text-[#F5F5F5]">
            <Calendar className="w-4 h-4 mr-2" />
            Período
          </Button>
          <Button className="bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]">
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      <Tabs defaultValue="performance" className="space-y-6">
        <TabsList className="bg-[#2B2B31] border border-[#3A3A42]">
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="financeiro">Financeiro</TabsTrigger>
          <TabsTrigger value="operacional">Operacional</TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-6">
          <Card className="bg-[#1F1F22] border-[#3A3A42]">
            <CardHeader>
              <CardTitle className="text-[#F5F5F5]">Recuperação Financeira - Últimos 6 Meses</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#3A3A42" />
                  <XAxis dataKey="month" stroke="#A7A7B0" />
                  <YAxis stroke="#A7A7B0" />
                  <Tooltip contentStyle={{ backgroundColor: "#2B2B31", border: "1px solid #3A3A42", borderRadius: "8px", color: "#F5F5F5" }} />
                  <Legend />
                  <Line type="monotone" dataKey="operadores" stroke="#F5C400" strokeWidth={2} name="Operadores (R$ mil)" />
                  <Line type="monotone" dataKey="ia" stroke="#22C55E" strokeWidth={2} name="IA (R$ mil)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: "Valor Total Recuperado", value: "R$ 2.847.320", change: "+18.2%" },
              { label: "Ticket Médio", value: "R$ 1.842", change: "+5.1%" },
              { label: "Taxa Média Conversão", value: "34.8%", change: "+3.7%" },
            ].map((metric) => (
              <Card key={metric.label} className="bg-[#1F1F22] border-[#3A3A42]">
                <CardContent className="p-6">
                  <p className="text-sm text-[#A7A7B0] mb-2">{metric.label}</p>
                  <p className="text-2xl font-bold text-[#F5F5F5] mb-1">{metric.value}</p>
                  <p className="text-sm text-[#22C55E]">{metric.change} vs mês anterior</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
