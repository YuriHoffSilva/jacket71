import { Phone, TrendingUp, Send, CheckCircle, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { day: "Seg", enviados: 240, convertidos: 85 },
  { day: "Ter", enviados: 320, convertidos: 112 },
  { day: "Qua", enviados: 280, convertidos: 98 },
  { day: "Qui", enviados: 310, convertidos: 108 },
  { day: "Sex", enviados: 290, convertidos: 101 },
];

export function Callbacks() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Callbacks</h1>
        <p className="text-sm text-[#A7A7B0]">Análise de callbacks enviados e performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Enviado", value: "1.440", icon: Send, color: "#3B82F6" },
          { label: "Convertidos", value: "504", icon: CheckCircle, color: "#22C55E" },
          { label: "Não Respondidos", value: "326", icon: XCircle, color: "#EF4444" },
          { label: "Taxa Conversão", value: "35%", icon: TrendingUp, color: "#F5C400" },
        ].map((metric) => (
          <Card key={metric.label} className="bg-[#1F1F22] border-[#3A3A42]">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${metric.color}15`, border: `1px solid ${metric.color}30` }}>
                  <metric.icon className="w-5 h-5" style={{ color: metric.color }} />
                </div>
                <div>
                  <p className="text-sm text-[#A7A7B0]">{metric.label}</p>
                  <p className="text-2xl font-bold text-[#F5F5F5]">{metric.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-[#1F1F22] border-[#3A3A42]">
        <CardHeader>
          <CardTitle className="text-[#F5F5F5]">Performance Semanal</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#3A3A42" />
              <XAxis dataKey="day" stroke="#A7A7B0" />
              <YAxis stroke="#A7A7B0" />
              <Tooltip contentStyle={{ backgroundColor: "#2B2B31", border: "1px solid #3A3A42", borderRadius: "8px", color: "#F5F5F5" }} />
              <Bar dataKey="enviados" fill="#3B82F6" name="Enviados" />
              <Bar dataKey="convertidos" fill="#22C55E" name="Convertidos" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
