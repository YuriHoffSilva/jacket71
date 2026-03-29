import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Plus, Briefcase, DollarSign, TrendingUp, Users } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";

import {
  createCarteira,
  deleteCarteira,
  listCarteiras,
  listFornecedores,
  updateCarteira,
  type Carteira,
  type Fornecedor,
} from "../lib/integrations";

import { getCurrentUser } from "../lib/session";




export function Carteiras() {
  const [isSavingCarteira, setIsSavingCarteira] = useState(false);
  const [drawerMessage, setDrawerMessage] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [carteiras, setCarteiras] = useState<Carteira[]>([]);
  const [isLoadingCarteiras, setIsLoadingCarteiras] = useState(true);
  const [editingCarteiraId, setEditingCarteiraId] = useState<string | null>(null);
  const [fornecedores, setFornecedores] = useState<Fornecedor[]>([]);



    const [formCarteira, setFormCarteira] = useState({
      slug: "",
      nome: "",
      descricao: "",
      atraso_inicial: "",
      atraso_final: "",
      orcamento: "",
      ativa: true,
      status: "ativa",
      orcamento_atual: "",
      meta: "",
      contracts: "",
      fornecedor_ids: [] as string[],
      fornecedor_nomes: [] as string[],
    });

    const formatCurrency = (value: number) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value || 0);

function handleCloseDrawer() {
  setIsDrawerOpen(false);
  setDrawerMessage("");
  setEditingCarteiraId?.(null);

  setFormCarteira({
    slug: "",
    nome: "",
    descricao: "",
    atraso_inicial: "",
    atraso_final: "",
    orcamento: "",
    ativa: true,
    status: "ativa",
    orcamento_atual: "",
    meta: "",
    contracts: "",
    fornecedor_ids: [],
    fornecedor_nomes: [],
  });
}


function handleEditCarteira(carteira: Carteira) {
  setDrawerMessage("");
  setEditingCarteiraId(carteira.id);
  setFormCarteira({
    slug: carteira.slug ?? "",
    nome: carteira.nome ?? "",
    descricao: carteira.descricao ?? "",
    atraso_inicial: carteira.atraso_inicial != null ? String(carteira.atraso_inicial) : "",
    atraso_final: carteira.atraso_final != null ? String(carteira.atraso_final) : "",
    orcamento: String(carteira.orcamento ?? ""),
    ativa: carteira.ativa ?? true,
    status: carteira.status ?? (carteira.ativa ? "ativa" : "inativa"),
    orcamento_atual: carteira.orcamento_atual ?? "",
    meta: carteira.meta ?? "",
    contracts: String(carteira.contracts ?? ""),
    fornecedor_ids: carteira.fornecedor_ids ?? [],
    fornecedor_nomes: carteira.fornecedor_nomes ?? [],
  });
  setIsDrawerOpen(true);
}

async function handleDeleteCarteira(carteira: Carteira) {
  const confirmed = window.confirm(
    `Tem certeza que deseja excluir a carteira "${carteira.nome}"?`
  );

  if (!confirmed) return;

  try {
    await deleteCarteira(carteira.id);
    await loadCarteiras();
  } catch (error) {
    console.error(error);
    setDrawerMessage("Não foi possível excluir a carteira.");
  }
}

async function handleSaveCarteira() {
  setDrawerMessage("");

  const slug = String(formCarteira.slug ?? "").trim();
const nome = String(formCarteira.nome ?? "").trim();
const atrasoInicialRaw = String(formCarteira.atraso_inicial ?? "").trim();
const atrasoFinalRaw = String(formCarteira.atraso_final ?? "").trim();
const orcamentoRaw = String(formCarteira.orcamento ?? "").trim();

if (!nome) {
  setDrawerMessage("Preencha o nome.");
  return;
}

if (!slug) {
  setDrawerMessage("Preencha o slug.");
  return;
}

if (atrasoInicialRaw === "") {
  setDrawerMessage("Preencha o atraso inicial.");
  return;
}

if (atrasoFinalRaw === "") {
  setDrawerMessage("Preencha o atraso final.");
  return;
}

if (orcamentoRaw === "") {
  setDrawerMessage("Preencha o orçamento.");
  return;
}

const atrasoInicial = Math.trunc(Number(atrasoInicialRaw));
const atrasoFinal = Math.trunc(Number(atrasoFinalRaw));
const orcamento = Number(orcamentoRaw);


  if (
    Number.isNaN(atrasoInicial) ||
    Number.isNaN(atrasoFinal) ||
    Number.isNaN(orcamento)
  ) {
    setDrawerMessage("Preencha os campos numéricos corretamente.");
    return;
  }

  if (atrasoInicial < 0 || atrasoFinal < 0) {
    setDrawerMessage("Os campos de atraso não podem ser negativos.");
    return;
  }

  if (atrasoFinal < atrasoInicial) {
    setDrawerMessage("O atraso final não pode ser menor que o inicial.");
    return;
  }

  if (orcamento < 0) {
    setDrawerMessage("O orçamento não pode ser negativo.");
    return;
  }

  try {
    setIsSavingCarteira(true);

    const currentUser = getCurrentUser();

    const payload = {
      slug,
      nome,
      descricao: formCarteira.descricao,
      ativa: formCarteira.ativa,
      atraso_inicial: atrasoInicial,
      atraso_final: atrasoFinal,
      orcamento,

      criado_por_id: currentUser?.id ?? null,
      criado_por_nome: currentUser?.nome ?? null,
      status: formCarteira.status || "ativa",
      orcamento_atual: formCarteira.orcamento_atual || null,
      meta: formCarteira.meta || null,
      contracts: formCarteira.contracts || null,

      fornecedor_ids: formCarteira.fornecedor_ids,
      fornecedor_nomes: formCarteira.fornecedor_nomes,
    };

    console.log("editingCarteiraId:", editingCarteiraId);
    console.log("payload:", payload);
    console.log("fornecedor_ids:", payload.fornecedor_ids);
    console.log("fornecedor_nomes:", payload.fornecedor_nomes);


    if (editingCarteiraId) {
      await updateCarteira(editingCarteiraId, payload);
      setDrawerMessage("Carteira atualizada com sucesso.");
    } else {
      await createCarteira(payload);
      setDrawerMessage("Carteira cadastrada com sucesso.");
    }

    await loadCarteiras();

    setEditingCarteiraId(null);
    setFormCarteira({
      slug: "",
      nome: "",
      descricao: "",
      atraso_inicial: "",
      atraso_final: "",
      orcamento: "",
      ativa: true,
      status: "ativa",
      orcamento_atual: "",
      meta: "",
      contracts: "",
      fornecedor_ids: [],
      fornecedor_nomes: [],
    });

  } catch (error) {
    console.error(error);
    setDrawerMessage(
      editingCarteiraId
        ? "Não foi possível atualizar a carteira."
        : "Não foi possível cadastrar a carteira."
    );
  } finally {
    setIsSavingCarteira(false);
  }
}



async function loadCarteiras() {
  try {
    setIsLoadingCarteiras(true);
    const data = await listCarteiras();
    setCarteiras(data);
  } catch (error) {
    console.error(error);
  } finally {
    setIsLoadingCarteiras(false);
  }
}

useEffect(() => {
  loadCarteiras(),
  loadFornecedores();
}, []);

async function loadFornecedores() {
  try {
    const data = await listFornecedores();
    setFornecedores(data);
  } catch (error) {
    console.error(error);
  }
}

function handleToggleFornecedor(fornecedor: Fornecedor) {
  setFormCarteira((prev) => {
    const jaExiste = prev.fornecedor_ids.includes(fornecedor.id);

    const nextIds = jaExiste
      ? prev.fornecedor_ids.filter((id) => id !== fornecedor.id)
      : [...prev.fornecedor_ids, fornecedor.id];

    const nextNomes = fornecedores
      .filter((item) => nextIds.includes(item.id))
      .map((item) => item.nome);

      console.log("fornecedor clicado:", fornecedor);
      console.log("nextIds:", nextIds);
      console.log("nextNomes:", nextNomes);

    return {
      ...prev,
      fornecedor_ids: nextIds,
      fornecedor_nomes: nextNomes,
    };
  });
}

function handleRemoveFornecedor(fornecedorId: string) {
  setFormCarteira((prev) => {
    const nextIds = prev.fornecedor_ids.filter((id) => id !== fornecedorId);

    const nextNomes = fornecedores
      .filter((item) => nextIds.includes(item.id))
      .map((item) => item.nome);

    return {
      ...prev,
      fornecedor_ids: nextIds,
      fornecedor_nomes: nextNomes,
    };
  });
}


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Carteiras e Fases</h1>
          <p className="text-sm text-[#A7A7B0]">Gestão de carteiras operacionais e fases estratégicas</p>
        </div>
        <Button
          onClick={() => setIsDrawerOpen(true)}
          className="bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]"
        >
        <Plus className="w-4 h-4 mr-2" />
          Nova Carteira
        </Button>
        {isDrawerOpen && (
  <>
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
      onClick={handleCloseDrawer}
    />

    <div>
  <label className="block text-sm mb-1 text-white">Status</label>
  <select
    value={formCarteira.status}
    onChange={(e) =>
      setFormCarteira((prev) => ({ ...prev, status: e.target.value }))
    }
    className="w-full rounded-md border border-white/10 bg-[#1A1A1A] px-3 py-2 text-sm text-white"
  >
    <option value="ativa">Ativa</option>
    <option value="inativa">Inativa</option>
    <option value="pausada">Pausada</option>
  </select>
</div>


    <div className="fixed top-0 right-0 h-full w-full max-w-2xl bg-[#111111] border-l border-white/10 shadow-2xl z-50 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
            <h2 className="text-xl font-bold text-white">
              {editingCarteiraId ? "Editar Carteira" : "Nova Carteira"}
            </h2>

            <p className="text-sm text-[#A7A7B0]">
              {editingCarteiraId
                ? "Atualize os dados da carteira."
                : "Cadastre uma nova carteira operacional."}
            </p>

            {editingCarteiraId && (
              <div className="mt-4">
                <label className="block text-sm mb-1 text-white">Carteira ativa?</label>
                <select
                  value={formCarteira.ativa ? "true" : "false"}
                  onChange={(e) =>
                    setFormCarteira((prev) => ({
                      ...prev,
                      ativa: e.target.value === "true",
                    }))
                  }
                  className="w-full rounded-md border border-white/10 bg-[#1A1A1A] px-3 py-2 text-sm text-white"
                >
                  <option value="true">Ativa</option>
                  <option value="false">Inativa</option>
                </select>
              </div>
            )}

            {drawerMessage && (
              <div className="mt-4 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white">
                {drawerMessage}
              </div>
            )}
          </div>


        <button
          type="button"
          onClick={handleCloseDrawer}
          className="text-sm text-[#A7A7B0] hover:text-white"
        >
          Fechar
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm mb-1 text-white">Nome</label>
          <input
            type="text"
            value={formCarteira.nome}
            onChange={(e) =>
              setFormCarteira((prev) => ({ ...prev, nome: e.target.value }))
            }
            className="w-full rounded-md border border-white/10 bg-[#1A1A1A] px-3 py-2 text-sm text-white"
            placeholder="Nome da carteira"
          />
        </div>

        <div>
          <label className="block text-sm mb-1 text-white">Slug</label>
          <input
            type="string"
            value={formCarteira.slug}
            onChange={(e) =>
              setFormCarteira((prev) => ({ ...prev, slug: e.target.value }))
            }
            className="w-full rounded-md border border-white/10 bg-[#1A1A1A] px-3 py-2 text-sm text-white"
            placeholder="0"
            />
          </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1 text-white">Atraso inicial</label>
            <input
              type="number"
              min="0"
              step="1"
              value={formCarteira.atraso_inicial}
              onChange={(e) =>
                setFormCarteira((prev) => ({ ...prev, atraso_inicial: e.target.value }))
              }
              className="w-full rounded-md border border-white/10 bg-[#1A1A1A] px-3 py-2 text-sm text-white"
              placeholder="0"
            />

           
           {/* Verificar preenchimento do campo Atraso*/}
            {/*<div className="text-xs text-red-400">
              estado: {JSON.stringify(formCarteira.atraso_inicial)}
            </div>*/}


          </div>

          <div>
            <div>
              <label className="block text-sm mb-1 text-white">Atraso final</label>
              <input
                type="number"
                min="0"
                step="1"
                value={formCarteira.atraso_final}
                onChange={(e) =>
                  setFormCarteira((prev) => ({ ...prev, atraso_final: e.target.value }))
                }
                className="w-full rounded-md border border-white/10 bg-[#1A1A1A] px-3 py-2 text-sm text-white"
                placeholder="0"
              />  
            </div>

          </div>
        </div>

        <div>
          <label className="block text-sm mb-1 text-white">Orçamento</label>
          <input
            type="number"
            step="0.01"
            value={formCarteira.orcamento}
            onChange={(e) =>
              setFormCarteira((prev) => ({ ...prev, orcamento: e.target.value }))
            }
            className="w-full rounded-md border border-white/10 bg-[#1A1A1A] px-3 py-2 text-sm text-white"
            placeholder="0.00"
          />
        </div>
        <div>
          <label className="block text-sm mb-1 text-white">Meta da Carteira</label>
          <input
            type="text"
            value={formCarteira.meta}
            onChange={(e) =>
              setFormCarteira((prev) => ({ ...prev, meta: e.target.value }))
            }
            className="w-full rounded-md border border-white/10 bg-[#1A1A1A] px-3 py-2 text-sm text-white"
            placeholder="Ex.: 15%, R$ 50.000 ou 200 contratos"
          />
        </div>

<div>
  <label className="block text-sm mb-2 text-white">Fornecedores</label>

  <div className="space-y-2 rounded-md border border-white/10 bg-[#1A1A1A] p-3">
    {fornecedores.length === 0 ? (
      <p className="text-sm text-[#A7A7B0]">Nenhum fornecedor cadastrado.</p>
    ) : (
      fornecedores.map((fornecedor) => {
        const checked = formCarteira.fornecedor_ids.includes(fornecedor.id);

        return (
          <label
            key={fornecedor.id}
            className="flex items-center gap-3 rounded-md px-2 py-2 hover:bg-white/5 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={checked}
              onChange={() => handleToggleFornecedor(fornecedor)}
            />
            <span className="text-sm text-white">{fornecedor.nome}</span>
          </label>
        );
      })
    )}
  </div>

  {formCarteira.fornecedor_nomes.length > 0 && (
    <div className="flex flex-wrap gap-2 mt-3">
      {formCarteira.fornecedor_ids.map((fornecedorId) => {
        const fornecedor = fornecedores.find((f) => f.id === fornecedorId);
        if (!fornecedor) return null;

        return (
          <span
            key={fornecedor.id}
            className="inline-flex items-center gap-2 rounded-full bg-[#F5C400]/10 border border-[#F5C400]/20 px-3 py-1 text-xs text-[#F5C400]"
          >
            {fornecedor.nome}
            <button
              type="button"
              onClick={() => handleRemoveFornecedor(fornecedor.id)}
              className="text-[#F5C400] hover:text-white"
            >
              ×
            </button>
          </span>
        );
      })}
    </div>
  )}
</div>


        <div>
          <label className="block text-sm mb-1 text-white">Descrição</label>
          <textarea
            value={formCarteira.descricao}
            onChange={(e) =>
              setFormCarteira((prev) => ({ ...prev, descricao: e.target.value }))
            }
            className="w-full rounded-md border border-white/10 bg-[#1A1A1A] px-3 py-2 text-sm text-white min-h-[120px]"
            placeholder="Descreva a carteira"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={handleCloseDrawer}
            className="rounded-md border border-white/10 px-4 py-2 text-sm text-white"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleSaveCarteira}
            disabled={isSavingCarteira}
            className="rounded-md bg-[#F5C400] px-4 py-2 text-sm font-medium text-[#0A0A0A] disabled:opacity-50"
            >
            {isSavingCarteira
              ? (editingCarteiraId ? "Atualizando..." : "Salvando...")
              : (editingCarteiraId ? "Atualizar carteira" : "Salvar carteira")
            }
          </button>
        </div>
      </div>
    </div>
  </>
)}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  {isLoadingCarteiras ? (
    <div className="col-span-full text-sm text-[#A7A7B0]">
      Carregando carteiras...
    </div>
  ) : carteiras.length === 0 ? (
    <div className="col-span-full rounded-lg border border-[#3A3A42] bg-[#1F1F22] p-6 text-sm text-[#A7A7B0]">
      Nenhuma carteira cadastrada ainda.
    </div>
  ) : (
    carteiras.map((carteira) => (
      <Card
        key={carteira.id}
        className="bg-[#1F1F22] border-[#3A3A42] hover:border-[#F5C400]/30 transition-all"
      >
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-[#F5C400]/10 border border-[#F5C400]/20 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-[#F5C400]" />
              </div>

              <div>
                <CardTitle className="text-[#F5F5F5] mb-1">
                  {carteira.nome}
                </CardTitle>
                <p className="text-xs text-[#A7A7B0]">
                  Cadastrada por: {carteira.criado_por_nome || "Não informado"}
                </p>
              </div>
            </div>

           <Badge
            variant="outline"
            className={
              carteira.ativa
                ? "bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]"
                : "bg-[#EF4444]/10 border-[#EF4444]/20 text-[#EF4444]"
            }
          >
            {carteira.ativa ? "ativa" : "inativa"}
          </Badge>

          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-[#A7A7B0] mb-1">Atraso inicial</p>
              <p className="text-lg font-semibold text-[#F5F5F5]">
                {carteira.atraso_inicial ?? 0}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#A7A7B0] mb-1">Fornecedor</p>
              <p className="text-sm text-[#F5F5F5]">
              {carteira.fornecedor_nomes?.length
                ? carteira.fornecedor_nomes.join(", ")
                : "Sem fornecedor"}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#A7A7B0] mb-1">Atraso final</p>
              <p className="text-lg font-semibold text-[#F5F5F5]">
                {carteira.atraso_final ?? 0}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-[#A7A7B0] mb-1">Contratos</p>
              <p className="text-lg font-semibold text-[#F5F5F5]">
                {carteira.total_contratos ?? 0}
              </p>
            </div>

            <div>
              <p className="text-xs text-[#A7A7B0] mb-1">Meta</p>
              <p className="text-lg font-semibold text-[#F5F5F5]">
                {carteira.meta || "Não informada"}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs text-[#A7A7B0] mb-1">Orçamento</p>
            <p className="text-lg font-semibold text-[#F5C400]">
              {formatCurrency(carteira.orcamento)}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#A7A7B0] mb-1">Orçamento atual</p>
            <p className="text-lg font-semibold text-[#F5F5F5]">
              {carteira.orcamento_atual || "Não informado"}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#A7A7B0] mb-1">Descrição</p>
            <p className="text-sm text-[#F5F5F5]">
              {carteira.descricao?.trim() || "Sem descrição"}
            </p>
          </div>

          

            <div className="flex gap-2 pt-3 border-t border-[#3A3A42]">
            <Link to={`/carteiras/${carteira.id}`} className="flex-1">
              <Button
                variant="outline"
                className="w-full bg-[#2B2B31] border-[#3A3A42] text-[#F5F5F5]"
              >
                Ver Detalhes
              </Button>
            </Link>

            <Button
              type="button"
              variant="outline"
              onClick={() => handleEditCarteira(carteira)}
              className="bg-[#2B2B31] border-[#3A3A42] text-[#F5C400]"
            >
              Editar
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => handleDeleteCarteira(carteira)}
              className="bg-[#2B2B31] border-[#3A3A42] text-red-400 hover:text-red-300"
            >
              Excluir
            </Button>
          </div>
        </CardContent>
      </Card>
    ))
  )}
</div>
</div> 
  );
}


