import { Filter, Plus, Play, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

const rules = [
  { id: 1, name: "Remover contratos duplicados", priority: "Alta", contracts: 45, status: "ativa", impact: "Limpeza de base" },
  { id: 2, name: "Validar CPF/CNPJ", priority: "Alta", contracts: 128, status: "ativa", impact: "Compliance" },
  { id: 3, name: "Atualizar valores negativos", priority: "Média", contracts: 12, status: "ativa", impact: "Correção" },
  { id: 4, name: "Normalizar endereços", priority: "Baixa", contracts: 234, status: "pausada", impact: "Padronização" },
];

export function Hygienization() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Higienização de Contratos</h1>
          <p className="text-sm text-[#A7A7B0]">Regras de validação e limpeza de dados</p>
        </div>
        <Button className="bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]">
          <Plus className="w-4 h-4 mr-2" />
          Nova Regra
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {rules.map((rule) => (
          <Card key={rule.id} className="bg-[#1F1F22] border-[#3A3A42]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-10 h-10 rounded-lg bg-[#F5C400]/10 border border-[#F5C400]/20 flex items-center justify-center">
                    <Filter className="w-5 h-5 text-[#F5C400]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-[#F5F5F5] mb-1">{rule.name}</h3>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className={rule.priority === "Alta" ? "bg-[#EF4444]/10 border-[#EF4444]/20 text-[#EF4444]" : rule.priority === "Média" ? "bg-[#F59E0B]/10 border-[#F59E0B]/20 text-[#F59E0B]" : "bg-[#3B82F6]/10 border-[#3B82F6]/20 text-[#3B82F6]"}>
                        Prioridade {rule.priority}
                      </Badge>
                      <span className="text-xs text-[#A7A7B0]">{rule.contracts} contratos impactados</span>
                      <span className="text-xs text-[#A7A7B0]">• {rule.impact}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge variant="outline" className={rule.status === "ativa" ? "bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]" : "bg-[#A7A7B0]/10 border-[#A7A7B0]/20 text-[#A7A7B0]"}>
                    {rule.status}
                  </Badge>
                  <Button variant="outline" size="sm" className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
                    <Play className="w-3 h-3 mr-1" />
                    Executar
                  </Button>
                  <Button variant="outline" size="sm" className="bg-[#2B2B31] border-[#3A3A42] text-[#F5C400]">
                    Editar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
