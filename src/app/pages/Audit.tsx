import { Activity, Filter, Search } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

const logs = [
  { id: 1, user: "Ana Silva", action: "Editou template", module: "Templates", date: "28/03/2026 14:32", criticality: "baixa", details: "Template 'Primeira Abordagem' atualizado" },
  { id: 2, user: "Carlos Mendes", action: "Criou usuário", module: "Administração", date: "28/03/2026 13:15", criticality: "alta", details: "Novo operador adicionado" },
  { id: 3, user: "Mariana Costa", action: "Alterou fase", module: "Carteiras", date: "28/03/2026 12:45", criticality: "média", details: "Fase 'Negociação' configurada" },
  { id: 4, user: "Sistema", action: "Executou higienização", module: "Higienização", date: "28/03/2026 10:00", criticality: "média", details: "45 contratos processados" },
  { id: 5, user: "Pedro Santos", action: "Exportou relatório", module: "Relatórios", date: "28/03/2026 09:30", criticality: "baixa", details: "Relatório de performance" },
];

export function Audit() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Auditoria e Logs</h1>
        <p className="text-sm text-[#A7A7B0]">Histórico de alterações e atividades do sistema</p>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A7A7B0]" />
          <Input placeholder="Buscar logs..." className="pl-10 bg-[#1F1F22] border-[#3A3A42] text-[#F5F5F5]" />
        </div>
        <Button variant="outline" className="bg-[#1F1F22] border-[#3A3A42] text-[#F5F5F5]">
          <Filter className="w-4 h-4 mr-2" />
          Filtros
        </Button>
      </div>

      <div className="space-y-2">
        {logs.map((log) => (
          <Card key={log.id} className="bg-[#1F1F22] border-[#3A3A42]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-10 h-10 rounded-lg bg-[#F5C400]/10 border border-[#F5C400]/20 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-[#F5C400]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-sm font-semibold text-[#F5F5F5]">{log.action}</h3>
                      <Badge variant="outline" className={log.criticality === "alta" ? "bg-[#EF4444]/10 border-[#EF4444]/20 text-[#EF4444]" : log.criticality === "média" ? "bg-[#F59E0B]/10 border-[#F59E0B]/20 text-[#F59E0B]" : "bg-[#3B82F6]/10 border-[#3B82F6]/20 text-[#3B82F6]"}>
                        {log.criticality}
                      </Badge>
                      <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#A7A7B0]">
                        {log.module}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-xs text-[#A7A7B0]">Por: {log.user}</p>
                      <span className="text-xs text-[#A7A7B0]">•</span>
                      <p className="text-xs text-[#A7A7B0]">{log.date}</p>
                      <span className="text-xs text-[#A7A7B0]">•</span>
                      <p className="text-xs text-[#A7A7B0]">{log.details}</p>
                    </div>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
                  Detalhes
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
