import { Settings as SettingsIcon, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export function Settings() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Configurações</h1>
          <p className="text-sm text-[#A7A7B0]">Configurações gerais do sistema</p>
        </div>
        <Button className="bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]">
          <Save className="w-4 h-4 mr-2" />
          Salvar Alterações
        </Button>
      </div>

      <Tabs defaultValue="geral" className="space-y-6">
        <TabsList className="bg-[#2B2B31] border border-[#3A3A42]">
          <TabsTrigger value="geral">Geral</TabsTrigger>
          <TabsTrigger value="canais">Canais</TabsTrigger>
          <TabsTrigger value="notificacoes">Notificações</TabsTrigger>
          <TabsTrigger value="seguranca">Segurança</TabsTrigger>
        </TabsList>

        <TabsContent value="geral" className="space-y-6">
          <Card className="bg-[#1F1F22] border-[#3A3A42]">
            <CardHeader>
              <CardTitle className="text-[#F5F5F5]">Informações da Empresa</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-[#F5F5F5]">Nome da Empresa</Label>
                <Input className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]" defaultValue="Jacket71 Cobrança Inteligente" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-[#F5F5F5]">CNPJ</Label>
                  <Input className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]" defaultValue="12.345.678/0001-90" />
                </div>
                <div>
                  <Label className="text-[#F5F5F5]">Telefone</Label>
                  <Input className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]" defaultValue="(11) 98765-4321" />
                </div>
              </div>

              <div>
                <Label className="text-[#F5F5F5]">Email de Suporte</Label>
                <Input className="bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]" defaultValue="suporte@jacket71.com" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1F1F22] border-[#3A3A42]">
            <CardHeader>
              <CardTitle className="text-[#F5F5F5]">Preferências do Sistema</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#F5F5F5]">Modo Escuro</p>
                  <p className="text-xs text-[#A7A7B0]">Interface com tema escuro (padrão)</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#F5F5F5]">IA Copilot Automático</p>
                  <p className="text-xs text-[#A7A7B0]">Ativar sugestões automáticas em conversas</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#F5F5F5]">Auditoria Completa</p>
                  <p className="text-xs text-[#A7A7B0]">Registrar todas as ações do sistema</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="canais">
          <Card className="bg-[#1F1F22] border-[#3A3A42]">
            <CardHeader>
              <CardTitle className="text-[#F5F5F5]">Canais Habilitados</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {["WhatsApp", "SMS", "Email", "Chat Web"].map((channel) => (
                <div key={channel} className="flex items-center justify-between p-3 bg-[#2B2B31] rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-[#F5F5F5]">{channel}</p>
                    <p className="text-xs text-[#A7A7B0]">Canal de comunicação integrado</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
