import { ArrowLeft, Edit } from "lucide-react";
import { Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

const phases = [
  { id: 1, name: "Primeira Abordagem", order: 1, contracts: 120, budget: "R$ 280.000", goal: 35, current: 32 },
  { id: 2, name: "Negociação", order: 2, contracts: 180, budget: "R$ 420.000", goal: 45, current: 42 },
  { id: 3, name: "Fechamento", order: 3, contracts: 90, budget: "R$ 350.000", goal: 65, current: 58 },
  { id: 4, name: "Pós-venda", order: 4, contracts: 60, budget: "R$ 180.000", goal: 75, current: 72 },
];

export function PortfolioDetail() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/carteiras">
            <Button variant="ghost" size="icon" className="text-[#A7A7B0] hover:text-[#F5C400]">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Cobrança 30 dias</h1>
            <p className="text-sm text-[#A7A7B0]">Gestão detalhada da carteira e suas fases</p>
          </div>
        </div>
        <Button className="bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]">
          <Edit className="w-4 h-4 mr-2" />
          Editar Carteira
        </Button>
      </div>

      <Tabs defaultValue="fases" className="space-y-6">
        <TabsList className="bg-[#2B2B31] border border-[#3A3A42]">
          <TabsTrigger value="fases">Fases</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="equipe">Equipe</TabsTrigger>
        </TabsList>

        <TabsContent value="fases" className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {phases.map((phase) => (
              <Card key={phase.id} className="bg-[#1F1F22] border-[#3A3A42]">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-[#F5F5F5] mb-1">{phase.name}</CardTitle>
                      <p className="text-sm text-[#A7A7B0]">Ordem: {phase.order}</p>
                    </div>
                    <Button variant="outline" size="sm" className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
                      Configurar
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-[#A7A7B0] mb-1">Contratos</p>
                      <p className="text-lg font-semibold text-[#F5F5F5]">{phase.contracts}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#A7A7B0] mb-1">Orçamento</p>
                      <p className="text-lg font-semibold text-[#F5C400]">{phase.budget}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#A7A7B0] mb-1">Meta</p>
                      <p className="text-lg font-semibold text-[#F5F5F5]">{phase.goal}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#A7A7B0] mb-1">Atual</p>
                      <Badge variant="outline" className={phase.current >= phase.goal ? "bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]" : "bg-[#F59E0B]/10 border-[#F59E0B]/20 text-[#F59E0B]"}>
                        {phase.current}%
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
