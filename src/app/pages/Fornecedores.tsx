import { useEffect, useMemo, useState } from "react";
import {
  createFornecedor,
  deleteFornecedor,
  listFornecedores,
  updateFornecedor,
  type Fornecedor,
} from "../lib/integrations";

export function Fornecedores() {
  const [fornecedores, setFornecedores] = useState<Fornecedor[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    fornecedor_id: "",
    nome: "",
    custo: "",
  });

  async function loadFornecedores() {
    try {
      setIsLoading(true);
      const data = await listFornecedores();
      setFornecedores(data);
    } catch (error) {
      console.error(error);
      setMessage("Não foi possível carregar os fornecedores.");
    } finally {
      setIsLoading(false);
    }
  }
async function handleSubmit() {
  if (!form.fornecedor_id.trim() || !form.nome.trim() || !form.custo) {
    setMessage("Preencha ID, nome e custo.");
    return;
  }

  const custoNumero = Number(form.custo);

  if (Number.isNaN(custoNumero) || custoNumero < 0) {
    setMessage("Informe um custo válido.");
    return;
  }

  try {
    setIsSaving(true);
    setMessage("");

    if (editingId) {
      await updateFornecedor(editingId, {
        fornecedor_id: form.fornecedor_id,
        nome: form.nome,
        custo: custoNumero,
      });
      setMessage("Fornecedor atualizado com sucesso.");
    } else {
      await createFornecedor({
        fornecedor_id: form.fornecedor_id,
        nome: form.nome,
        custo: custoNumero,
      });
      setMessage("Fornecedor cadastrado com sucesso.");
    }

    setForm({
      fornecedor_id: "",
      nome: "",
      custo: "",
    });

    setEditingId(null);
    await loadFornecedores();
  } catch (error) {
    console.error(error);
    setMessage("Não foi possível salvar o fornecedor.");
  } finally {
    setIsSaving(false);
  }
}

function handleEdit(item: Fornecedor) {
  setEditingId(item.id);
  setForm({
    fornecedor_id: item.fornecedor_id,
    nome: item.nome,
    custo: String(item.custo),
  });
  setMessage("");
}

function handleCancelEdit() {
  setEditingId(null);
  setForm({
    fornecedor_id: "",
    nome: "",
    custo: "",
  });
  setMessage("");
}

async function handleDelete(item: Fornecedor) {
  const confirmar = window.confirm(`Deseja excluir o fornecedor "${item.nome}"?`);

  if (!confirmar) return;

  try {
    setMessage("");
    await deleteFornecedor(item.id);

    if (editingId === item.id) {
      handleCancelEdit();
    }

    setMessage("Fornecedor excluído com sucesso.");
    await loadFornecedores();
  } catch (error) {
    console.error(error);
    setMessage("Não foi possível excluir o fornecedor.");
  }
}

  useEffect(() => {
    loadFornecedores();
  }, []);

  const fornecedoresFiltrados = useMemo(() => {
    const term = search.toLowerCase().trim();

    if (!term) return fornecedores;

    return fornecedores.filter((item) => {
      return (
        item.nome.toLowerCase().includes(term) ||
        item.fornecedor_id.toLowerCase().includes(term)
      );
    });
  }, [fornecedores, search]);

  return (
  <div className="p-6 space-y-6">
    <div>
      <h1 className="text-2xl font-bold">Fornecedores</h1>
      <p className="text-sm text-muted-foreground">
        Cadastre e gerencie os fornecedores da operação.
      </p>
    </div>

    {message && (
      <div className="rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm">
        {message}
      </div>
    )}

    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="rounded-lg border p-4 space-y-4 lg:col-span-1">
        <div>
          <h2 className="text-lg font-semibold">
            {editingId ? "Editar fornecedor" : "Novo fornecedor"}
          </h2>
          <p className="text-sm text-muted-foreground">
            Preencha os dados abaixo.
          </p>
        </div>

        <div className="space-y-3">
          <div className="space-y-1">
            <label className="text-sm font-medium">ID do fornecedor</label>
            <input
              type="text"
              value={form.fornecedor_id}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, fornecedor_id: e.target.value }))
              }
              placeholder="Ex: FORN-001"
              className="w-full rounded-md border px-3 py-2 text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">Nome</label>
            <input
              type="text"
              value={form.nome}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, nome: e.target.value }))
              }
              placeholder="Nome do fornecedor"
              className="w-full rounded-md border px-3 py-2 text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">Custo</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={form.custo}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, custo: e.target.value }))
              }
              placeholder="0.00"
              className="w-full rounded-md border px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
            disabled={isSaving}
            >
            {isSaving
              ? "Salvando..."
              : editingId
              ? "Salvar alterações"
              : "Cadastrar fornecedor"}
          </button>

          {editingId && (
            <button
                type="button"
                onClick={handleCancelEdit}
                className="rounded-md border px-4 py-2 text-sm"
                >
                Cancelar
                </button>
          )}
        </div>
      </div>

      <div className="rounded-lg border p-4 space-y-4 lg:col-span-2">
        <input
          type="text"
          placeholder="Buscar por nome ou ID do fornecedor"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-md border px-3 py-2 text-sm"
        />

        <div className="space-y-3">
          {isLoading ? (
            <p className="text-sm">Carregando fornecedores...</p>
          ) : fornecedoresFiltrados.length === 0 ? (
            <p className="text-sm">Nenhum fornecedor encontrado.</p>
          ) : (
            fornecedoresFiltrados.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border p-4 flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold">{item.nome}</p>
                  <p className="text-sm text-muted-foreground">
                    ID: {item.fornecedor_id}
                  </p>
                </div>

                <div className="text-right space-y-2">
                    <p className="text-sm font-medium">
                    {Number(item.custo).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                    })}
                </p>

                <div className="flex justify-end gap-2">
                <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    className="rounded-md border px-3 py-1 text-xs"
                >
                Editar
                </button>

            <button
                type="button"
                onClick={() => handleDelete(item)}
                className="rounded-md border border-red-500/30 px-3 py-1 text-xs text-red-500"
                >
                Excluir
                </button>
             </div>
            </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  </div>
);

}
