export type UserProfile = "admin" | "operador" | "planejamento";


export interface JacketUser {
  id: string;
  nome: string;
  email: string;
  senha: string;
  perfil: UserProfile;
  carteira?: string | null;
  created_at?: string;
}

export interface CreateUserPayload {
  nome: string;
  email: string;
  senha: string;
  perfil: UserProfile;
  carteira?: string | null;
}

export interface CarteiraRecord {
  id: string;
  slug?: string | null;
  nome: string;
  descricao?: string | null;

  atraso_inicial?: number | null;
  atraso_final?: number | null;

  orcamento?: number | null;
  orcamento_atual?: number | null;
  orcamento_disponivel?: number | null;
  valor_total?: number | null;

  ativa?: boolean | null;
  status?: string | null;

  meta?: number | null;
  contracts?: number | null;
  total_contratos?: number | null;

  fase?: string | null;

  fornecedor_id?: string | null;
  fornecedor_ids?: string[] | null;
  fornecedor_nomes?: string[] | null;

  criado_por_nome?: string | null;

  created_at?: string;
  updated_at?: string;

  [key: string]: unknown;
}

export type Carteira = CarteiraRecord;


export interface PlanningChatMessage {
  role: "user" | "assistant";
  content: string;
  created_at?: string;
}

export interface PlanningAgendaItem {
  data: string;
  objetivo: string;
  acao: string;
  canal: string;
  verba_sugerida: number;
  detalhes: string;
  meta?: string;
}

export interface PlanningStrategy {
  id: string;
  titulo: string;
  resumo: string;
  racional: string;
  kpis: Record<string, string | number | null>;
  agenda: PlanningAgendaItem[];
}

export interface PlanningResult {
  strategy_set_name: string;
  carteira_id?: string;
  carteira_nome?: string;
  faixa_atraso?: {
    inicial: number;
    final: number;
    label?: string;
  };
  orcamento_disponivel?: number;
  valor_carteira?: number;
  dias_uteis_restantes: string[];
  estrategias: PlanningStrategy[];
  assistant_message?: string;
}

export interface PlanningContextPayload {
  nome: string;
  carteira_id?: string;
  carteira_nome: string;
  faixa_atraso_inicial: number;
  faixa_atraso_final: number;
  valor_carteira: number;
  orcamento_disponivel: number;
  objetivo?: string;
  observacoes?: string;
  dias_uteis_restantes: string[];
}

export interface PlanningRecord {
  id: string;
  nome: string;
  carteira_id?: string | null;
  carteira_nome?: string | null;
  faixa_atraso_inicial?: number | null;
  faixa_atraso_final?: number | null;
  valor_carteira?: number | null;
  orcamento_disponivel?: number | null;
  status: "rascunho" | "gerando" | "gerado" | "definida";
  estrategia_selecionada_id?: string | null;
  contexto_json: PlanningContextPayload | Record<string, unknown>;
  resultado_json: PlanningResult | Record<string, unknown>;
  chat_json: PlanningChatMessage[];
  created_at?: string;
  updated_at?: string;
}

export interface GeneratePlanningPayload extends PlanningContextPayload {
  action: "generate";
  history: PlanningChatMessage[];
  usuario?: Partial<JacketUser>;
}

export interface RefinePlanningPayload extends PlanningContextPayload {
  action: "refine";
  history: PlanningChatMessage[];
  estrategias_atuais: PlanningStrategy[];
  usuario?: Partial<JacketUser>;
}

export interface CopilotPayload {
  message: string;
  history: Array<{ role: "user" | "assistant"; content: string }>;
  usuario?: Partial<JacketUser>;
  cliente?: Record<string, unknown>;
}

export interface Fornecedor {
  id: string;
  nome: string;
  email?: string | null;
  telefone?: string | null;
  documento?: string | null;
  status?: string | null;
  created_at?: string;
  updated_at?: string;
  [key: string]: unknown;
}


export interface CreateCarteiraPayload {
  slug?: string | null;
  nome: string;
  descricao?: string | null;

  atraso_inicial?: number | null;
  atraso_final?: number | null;

  orcamento?: number | null;
  orcamento_atual?: number | null;
  orcamento_disponivel?: number | null;
  valor_total?: number | null;

  ativa?: boolean | null;
  status?: string | null;

  meta?: number | null;
  contracts?: number | null;
  fase?: string | null;

  fornecedor_id?: string | null;
  fornecedor_ids?: string[] | null;
  fornecedor_nomes?: string[] | null;

  [key: string]: unknown;
}

export async function createCarteira(payload: CreateCarteiraPayload) {
  const response = await fetch(buildTableUrl("carteiras"), {
    method: "POST",
    headers: {
      ...getHeaders(true),
      Prefer: "return=representation",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorPayload = await parseJsonSafe<{ message?: string; hint?: string }>(response);
    throw new Error(
      errorPayload?.message ||
        errorPayload?.hint ||
        "Não foi possível criar a carteira.",
    );
  }

  const data = (await parseJsonSafe<CarteiraRecord[]>(response)) || [];
  return data[0] || null;
}

export async function updateCarteira(
  id: string,
  payload: Partial<CreateCarteiraPayload>,
) {
  const response = await fetch(
    buildTableUrl("carteiras", `?id=eq.${encodeURIComponent(id)}`),
    {
      method: "PATCH",
      headers: {
        ...getHeaders(true),
        Prefer: "return=representation",
      },
      body: JSON.stringify(payload),
    },
  );

  if (!response.ok) {
    const errorPayload = await parseJsonSafe<{ message?: string; hint?: string }>(response);
    throw new Error(
      errorPayload?.message ||
        errorPayload?.hint ||
        "Não foi possível atualizar a carteira.",
    );
  }

  const data = (await parseJsonSafe<CarteiraRecord[]>(response)) || [];
  return data[0] || null;
}

export async function deleteCarteira(id: string) {
  const response = await fetch(
    buildTableUrl("carteiras", `?id=eq.${encodeURIComponent(id)}`),
    {
      method: "DELETE",
      headers: getHeaders(true),
    },
  );

  if (!response.ok) {
    const errorPayload = await parseJsonSafe<{ message?: string; hint?: string }>(response);
    throw new Error(
      errorPayload?.message ||
        errorPayload?.hint ||
        "Não foi possível excluir a carteira.",
    );
  }
}

export async function listFornecedores() {
  const response = await fetch(
    buildTableUrl("fornecedores", "?select=*&order=nome.asc"),
    {
      headers: getHeaders(),
    },
  );

  if (!response.ok) {
    return [];
  }

  return (await parseJsonSafe<Fornecedor[]>(response)) || [];
}

export interface CreateFornecedorPayload {
  nome: string;
  email?: string | null;
  telefone?: string | null;
  documento?: string | null;
  status?: string | null;
  [key: string]: unknown;
}

export async function createFornecedor(payload: CreateFornecedorPayload) {
  const response = await fetch(buildTableUrl("fornecedores"), {
    method: "POST",
    headers: {
      ...getHeaders(true),
      Prefer: "return=representation",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorPayload = await parseJsonSafe<{ message?: string; hint?: string }>(response);
    throw new Error(
      errorPayload?.message ||
        errorPayload?.hint ||
        "Não foi possível criar o fornecedor."
    );
  }

  const data = (await parseJsonSafe<Fornecedor[]>(response)) || [];
  return data[0] || null;
}

export async function updateFornecedor(
  id: string,
  payload: Partial<CreateFornecedorPayload>,
) {
  const response = await fetch(
    buildTableUrl("fornecedores", `?id=eq.${encodeURIComponent(id)}`),
    {
      method: "PATCH",
      headers: {
        ...getHeaders(true),
        Prefer: "return=representation",
      },
      body: JSON.stringify(payload),
    },
  );

  if (!response.ok) {
    const errorPayload = await parseJsonSafe<{ message?: string; hint?: string }>(response);
    throw new Error(
      errorPayload?.message ||
        errorPayload?.hint ||
        "Não foi possível atualizar o fornecedor."
    );
  }

  const data = (await parseJsonSafe<Fornecedor[]>(response)) || [];
  return data[0] || null;
}

export async function deleteFornecedor(id: string) {
  const response = await fetch(
    buildTableUrl("fornecedores", `?id=eq.${encodeURIComponent(id)}`),
    {
      method: "DELETE",
      headers: getHeaders(true),
    },
  );

  if (!response.ok) {
    const errorPayload = await parseJsonSafe<{ message?: string; hint?: string }>(response);
    throw new Error(
      errorPayload?.message ||
        errorPayload?.hint ||
        "Não foi possível excluir o fornecedor."
    );
  }
}



const DEFAULT_SUPABASE_URL = "https://wwvybmywvqpdxephrxcw.supabase.co";
const DEFAULT_SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind3dnlibXl3dnFwZHhlcGhyeGN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ3MTY0ODIsImV4cCI6MjA5MDI5MjQ4Mn0.vOyJo0OxXsBL0KKj7A7Lqb8Kk97Tju4P68gK6ecn_wk";
const DEFAULT_N8N_WEBHOOK_URL =
  "https://jacket71.app.n8n.cloud/webhook/932cd022-46ef-462b-ba1f-67cc1598acf7";

export const integrationConfig = {
  supabaseUrl: (import.meta.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL).replace(/\/$/, ""),
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_ANON_KEY,
  n8nWebhookUrl: import.meta.env.VITE_N8N_WEBHOOK_URL || DEFAULT_N8N_WEBHOOK_URL,
  planningWebhookUrl:
    import.meta.env.VITE_N8N_PLANNING_WEBHOOK_URL ||
    import.meta.env.VITE_N8N_WEBHOOK_URL ||
    DEFAULT_N8N_WEBHOOK_URL,
};

function getHeaders(contentType = false) {
  return {
    apikey: integrationConfig.supabaseAnonKey,
    Authorization: `Bearer ${integrationConfig.supabaseAnonKey}`,
    ...(contentType ? { "Content-Type": "application/json" } : {}),
  };
}

async function parseJsonSafe<T>(response: Response): Promise<T | null> {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

function buildTableUrl(table: string, query = "") {
  return `${integrationConfig.supabaseUrl}/rest/v1/${table}${query}`;
}

function normalizeNumber(value: unknown) {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const normalized = Number(value.replace(/\./g, "").replace(",", "."));
    return Number.isFinite(normalized) ? normalized : 0;
  }
  return 0;
}

function extractPlanningResult(payload: unknown): PlanningResult {
  const visited = new Set<unknown>();

  function walk(node: unknown): PlanningResult | null {
    if (!node || typeof node !== "object") return null;
    if (visited.has(node)) return null;
    visited.add(node);

    const maybe = node as Record<string, unknown>;
    if (Array.isArray(maybe.estrategias)) {
      return {
        strategy_set_name: String(maybe.strategy_set_name || "Estratégias geradas"),
        carteira_id: maybe.carteira_id ? String(maybe.carteira_id) : undefined,
        carteira_nome: maybe.carteira_nome ? String(maybe.carteira_nome) : undefined,
        faixa_atraso: typeof maybe.faixa_atraso === "object" && maybe.faixa_atraso
          ? {
              inicial: normalizeNumber((maybe.faixa_atraso as Record<string, unknown>).inicial),
              final: normalizeNumber((maybe.faixa_atraso as Record<string, unknown>).final),
              label: (maybe.faixa_atraso as Record<string, unknown>).label
                ? String((maybe.faixa_atraso as Record<string, unknown>).label)
                : undefined,
            }
          : undefined,
        orcamento_disponivel: normalizeNumber(maybe.orcamento_disponivel),
        valor_carteira: normalizeNumber(maybe.valor_carteira),
        dias_uteis_restantes: Array.isArray(maybe.dias_uteis_restantes)
          ? maybe.dias_uteis_restantes.map(String)
          : [],
        estrategias: (maybe.estrategias as unknown[]).map((item, index) => {
          const source = (item || {}) as Record<string, unknown>;
          return {
            id: String(source.id || `opcao_${index + 1}`),
            titulo: String(source.titulo || `Estratégia ${index + 1}`),
            resumo: String(source.resumo || ""),
            racional: String(source.racional || ""),
            kpis:
              typeof source.kpis === "object" && source.kpis
                ? (source.kpis as Record<string, string | number | null>)
                : {},
            agenda: Array.isArray(source.agenda)
              ? source.agenda.map((agendaItem) => {
                  const agenda = (agendaItem || {}) as Record<string, unknown>;
                  return {
                    data: String(agenda.data || ""),
                    objetivo: String(agenda.objetivo || ""),
                    acao: String(agenda.acao || ""),
                    canal: String(agenda.canal || ""),
                    verba_sugerida: normalizeNumber(agenda.verba_sugerida),
                    detalhes: String(agenda.detalhes || ""),
                    meta: agenda.meta ? String(agenda.meta) : undefined,
                  };
                })
              : [],
          };
        }),
      };
    }

    for (const value of Object.values(maybe)) {
      const found = walk(value);
      if (found) return found;
    }

    return null;
  }

  const found = walk(payload);

  if (!found) {
    throw new Error("O retorno do n8n não trouxe o JSON estruturado de estratégias.");
  }

  return found;
}

async function parsePlanningWebhookResponse(response: Response): Promise<PlanningResult> {
  const text = await response.text();

  if (!text) {
    throw new Error("O webhook de planejamento respondeu vazio.");
  }

  try {
    const parsed = JSON.parse(text);
    return extractPlanningResult(parsed);
  } catch {
    throw new Error("O webhook de planejamento não retornou JSON válido.");
  }
}

export async function loginWithSupabase(email: string, senha: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedPassword = senha.trim();

  const query = `?email=eq.${encodeURIComponent(normalizedEmail)}&senha=eq.${encodeURIComponent(
    normalizedPassword,
  )}&select=*`;

  const response = await fetch(buildTableUrl("usuarios", query), {
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error("Não foi possível validar o usuário no Supabase.");
  }

  const data = (await parseJsonSafe<JacketUser[]>(response)) || [];
  return data[0] || null;
}

export async function listUsers() {
  const response = await fetch(
    buildTableUrl("usuarios", "?select=*&order=created_at.desc.nullslast,nome.asc"),
    {
      headers: getHeaders(),
    },
  );

  if (!response.ok) {
    throw new Error("Não foi possível carregar os usuários.");
  }

  return (await parseJsonSafe<JacketUser[]>(response)) || [];
}

export async function createUser(payload: CreateUserPayload) {
  const response = await fetch(buildTableUrl("usuarios"), {
    method: "POST",
    headers: {
      ...getHeaders(true),
      Prefer: "return=representation",
    },
    body: JSON.stringify({
      nome: payload.nome.trim(),
      email: payload.email.trim().toLowerCase(),
      senha: payload.senha,
      perfil: payload.perfil,
      carteira: payload.carteira?.trim() || null,
    }),
  });

  if (!response.ok) {
    const errorPayload = await parseJsonSafe<{ message?: string; hint?: string }>(response);
    throw new Error(errorPayload?.message || errorPayload?.hint || "Não foi possível cadastrar o usuário.");
  }

  const data = (await parseJsonSafe<JacketUser[]>(response)) || [];
  return data[0] || null;
}

export async function deleteUser(id: string) {
  const response = await fetch(buildTableUrl("usuarios", `?id=eq.${encodeURIComponent(id)}`), {
    method: "DELETE",
    headers: getHeaders(true),
  });

  if (!response.ok) {
    throw new Error("Não foi possível excluir o usuário.");
  }
}

export async function listCarteiras() {
  const response = await fetch(
    buildTableUrl("carteiras", "?select=*&order=created_at.desc.nullslast,nome.asc"),
    {
      headers: getHeaders(),
    },
  );

  if (!response.ok) {
    return [];
  }

  return (await parseJsonSafe<CarteiraRecord[]>(response)) || [];
}

export async function listPlanejamentos() {
  const response = await fetch(
    buildTableUrl("planejamentos", "?select=*&order=created_at.desc.nullslast"),
    {
      headers: getHeaders(),
    },
  );

  if (!response.ok) {
    throw new Error("Não foi possível carregar os planejamentos.");
  }

  return (await parseJsonSafe<PlanningRecord[]>(response)) || [];
}

export async function createPlanejamento(
  payload: Omit<PlanningRecord, "id" | "created_at" | "updated_at">,
) {
  const response = await fetch(buildTableUrl("planejamentos"), {
    method: "POST",
    headers: {
      ...getHeaders(true),
      Prefer: "return=representation",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorPayload = await parseJsonSafe<{ message?: string; hint?: string }>(response);
    throw new Error(
      errorPayload?.message ||
        errorPayload?.hint ||
        "Não foi possível criar o planejamento."
    );
  }

  const data = (await parseJsonSafe<PlanningRecord[]>(response)) || [];
  return data[0] || null;
}

export async function updatePlanejamento(
  id: string,
  payload: Partial<Omit<PlanningRecord, "id" | "created_at" | "updated_at">>,
) {
  const response = await fetch(buildTableUrl("planejamentos", `?id=eq.${encodeURIComponent(id)}`), {
    method: "PATCH",
    headers: {
      ...getHeaders(true),
      Prefer: "return=representation",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorPayload = await parseJsonSafe<{ message?: string; hint?: string }>(response);
    throw new Error(errorPayload?.message || errorPayload?.hint || "Não foi possível atualizar o planejamento.");
  }

  const data = (await parseJsonSafe<PlanningRecord[]>(response)) || [];
  return data[0] || null;
}

export async function generatePlanningStrategies(payload: GeneratePlanningPayload) {
  const response = await fetch(integrationConfig.planningWebhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("O webhook de planejamento não respondeu corretamente.");
  }

  return parsePlanningWebhookResponse(response);
}

export async function refinePlanningStrategies(payload: RefinePlanningPayload) {
  const response = await fetch(integrationConfig.planningWebhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("O refinamento da estratégia falhou no webhook.");
  }

  return parsePlanningWebhookResponse(response);
}

export async function triggerCopilotWebhook(payload: CopilotPayload) {
  const response = await fetch(integrationConfig.n8nWebhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("O webhook do n8n não respondeu corretamente.");
  }

  const text = await response.text();
  return text.trim() || "Sem resposta do webhook.";
}
