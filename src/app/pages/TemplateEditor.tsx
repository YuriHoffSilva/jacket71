import { Save, Sparkles, Eye } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";

export function TemplateEditor() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Editor de Template</h1>
          <p className="text-sm text-[#A7A7B0]">Crie e edite templates com assistência de IA</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-[#1F1F22] border-[#3A3A42] text-[#F5F5F5]">
            <Eye className="w-4 h-4 mr-2" />
            Pré-visualizar
          </Button>
          <Button className="bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]">
            <Save className="w-4 h-4 mr-2" />
            Salvar Template
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-[#1F1F22] border-[#3A3A42]">
            <CardHeader>
              <CardTitle className="text-[#F5F5F5]">Informações Básicas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-[#F5F5F5]">Nome do Template</Label>
                <Input className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]" placeholder="Ex: Primeira Abordagem Empática" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-[#F5F5F5]">Categoria</Label>
                  <Select>
                    <SelectTrigger className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cobranca">Cobrança</SelectItem>
                      <SelectItem value="negociacao">Negociação</SelectItem>
                      <SelectItem value="preventiva">Preventiva</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-[#F5F5F5]">Canal</Label>
                  <Select>
                    <SelectTrigger className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                      <SelectItem value="sms">SMS</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-[#F5F5F5]">Fase</Label>
                  <Select>
                    <SelectTrigger className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="primeira">Primeira Abordagem</SelectItem>
                      <SelectItem value="negociacao">Negociação</SelectItem>
                      <SelectItem value="fechamento">Fechamento</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-[#F5F5F5]">Tom de Voz</Label>
                  <Select>
                    <SelectTrigger className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="empatico">Empático</SelectItem>
                      <SelectItem value="profissional">Profissional</SelectItem>
                      <SelectItem value="firme">Firme</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1F1F22] border-[#3A3A42]">
            <CardHeader>
              <CardTitle className="text-[#F5F5F5]">Conteúdo da Mensagem</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-[#F5F5F5]">Mensagem Principal</Label>
                <Textarea
                  className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5] min-h-[200px]"
                  placeholder="Digite o conteúdo da mensagem..."
                  defaultValue="Olá {nome_cliente}, tudo bem? Sou {nome_operador} da empresa. Notei que você tem um contrato em aberto no valor de {valor_contrato}. Gostaria de conversar sobre as melhores opções de pagamento para você?"
                />
                <p className="text-xs text-[#A7A7B0] mt-2">
                  Use variáveis: {"{nome_cliente}"}, {"{valor_contrato}"}, {"{nome_operador}"}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-[#F5C400]/10 to-transparent border-[#F5C400]/30">
            <CardHeader>
              <CardTitle className="text-[#F5F5F5] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#F5C400]" />
                Assistente IA
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-[#2B2B31] rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#A7A7B0]">Clareza</span>
                  <Badge variant="outline" className="bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]">
                    Ótima
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#A7A7B0]">Persuasão</span>
                  <Badge variant="outline" className="bg-[#F59E0B]/10 border-[#F59E0B]/20 text-[#F59E0B]">
                    Média
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#A7A7B0]">Compliance</span>
                  <Badge variant="outline" className="bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]">
                    Aprovado
                  </Badge>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#F5F5F5] mb-2">Sugestões da IA:</p>
                <div className="space-y-2">
                  <div className="p-2 bg-[#2B2B31] rounded text-xs text-[#A7A7B0]">
                    ✓ Mensagem clara e objetiva
                  </div>
                  <div className="p-2 bg-[#2B2B31] rounded text-xs text-[#A7A7B0]">
                    ⚠ Considere adicionar senso de urgência
                  </div>
                  <div className="p-2 bg-[#2B2B31] rounded text-xs text-[#A7A7B0]">
                    ✓ Tom empático adequado
                  </div>
                </div>
              </div>

              <Button className="w-full bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]">
                Otimizar com IA
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-[#1F1F22] border-[#3A3A42]">
            <CardHeader>
              <CardTitle className="text-[#F5F5F5]">Pré-visualização</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-[#2B2B31] rounded-lg">
                <p className="text-sm text-[#F5F5F5]">
                  Olá Maria Silva, tudo bem? Sou Ricardo Costa da empresa. Notei que você tem um contrato em aberto no valor de R$ 2.450,00. Gostaria de conversar sobre as melhores opções de pagamento para você?
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
