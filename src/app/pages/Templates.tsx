import { Plus, Search, Filter, Edit, Copy, Archive, TrendingUp } from "lucide-react";
import { Link } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";

const templates = [
  { id: 1, name: "Primeira Abordagem Empática", category: "Cobrança", phase: "Primeira Abordagem", channel: "WhatsApp", usage: 89, conversion: 42, status: "ativo" },
  { id: 2, name: "Negociação com Desconto", category: "Negociação", phase: "Negociação", channel: "WhatsApp", usage: 76, conversion: 38, status: "ativo" },
  { id: 3, name: "Lembrete Amigável Preventivo", category: "Preventiva", phase: "Preventiva", channel: "SMS", usage: 134, conversion: 51, status: "ativo" },
  { id: 4, name: "Renegociação com Parcelamento", category: "Renegociação", phase: "Fechamento", channel: "WhatsApp", usage: 45, conversion: 35, status: "ativo" },
  { id: 5, name: "Callback Pós Promessa", category: "Acompanhamento", phase: "Pós-venda", channel: "WhatsApp", usage: 28, conversion: 29, status: "ativo" },
];

export function Templates() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Templates</h1>
          <p className="text-sm text-[#A7A7B0]">Gestão de templates de mensagens inteligentes</p>
        </div>
        <Link to="/templates/novo">
          <Button className="bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]">
            <Plus className="w-4 h-4 mr-2" />
            Novo Template
          </Button>
        </Link>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A7A7B0]" />
          <Input placeholder="Buscar templates..." className="pl-10 bg-[#1F1F22] border-[#3A3A42] text-[#F5F5F5]" />
        </div>
        <Button variant="outline" className="bg-[#1F1F22] border-[#3A3A42] text-[#F5F5F5]">
          <Filter className="w-4 h-4 mr-2" />
          Filtros
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((template) => (
          <Card key={template.id} className="bg-[#1F1F22] border-[#3A3A42] hover:border-[#F5C400]/30 transition-all">
            <CardContent className="p-5 space-y-4">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-semibold text-[#F5F5F5]">{template.name}</h3>
                  <Badge variant="outline" className="bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]">
                    {template.status}
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#A7A7B0] text-xs">
                    {template.category}
                  </Badge>
                  <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#A7A7B0] text-xs">
                    {template.phase}
                  </Badge>
                  <Badge variant="outline" className="bg-[#2B2B31] border-[#3A3A42] text-[#A7A7B0] text-xs">
                    {template.channel}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#3A3A42]">
                <div>
                  <p className="text-xs text-[#A7A7B0] mb-1">Uso</p>
                  <p className="text-sm font-semibold text-[#F5F5F5]">{template.usage}x</p>
                </div>
                <div>
                  <p className="text-xs text-[#A7A7B0] mb-1">Conversão</p>
                  <p className="text-sm font-semibold text-[#22C55E]">{template.conversion}%</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Link to={`/templates/${template.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
                    <Edit className="w-3 h-3 mr-1" />
                    Editar
                  </Button>
                </Link>
                <Button variant="outline" size="sm" className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
