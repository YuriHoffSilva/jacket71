import { createBrowserRouter } from "react-router";
import { MainLayout } from "./components/layout/MainLayout";
import { Login } from "./pages/Login";
import { Fornecedores } from "./pages/Fornecedores";
import { Dashboard } from "./pages/Dashboard";
import { Operation } from "./pages/Operation";
import { AIMonitoring } from "./pages/AIMonitoring";
import { Templates } from "./pages/Templates";
import { TemplateEditor } from "./pages/TemplateEditor";
import { Callbacks } from "./pages/Callbacks";
import { PortfolioDetail } from "./pages/PortfolioDetail";
import { Planning } from "./pages/Planning";
import { PromptN8N } from "./pages/PromptN8N";
import { Hygienization } from "./pages/Hygienization";
import { Reports } from "./pages/Reports";
import { Administration } from "./pages/Administration";
import { Audit } from "./pages/Audit";
import { Settings } from "./pages/Settings";
import { NotFound } from "./pages/NotFound";
import { Carteiras } from "./pages/Carteiras";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Carteiras,
      },
      {
        path: "operacao",
        Component: Operation,
      },
      {
        path: "ia-autoatendimento",
        Component: AIMonitoring,
      },
      {
        path: "templates",
        Component: Templates,
      },
      {
        path: "templates/novo",
        Component: TemplateEditor,
      },
      {
        path: "templates/:id",
        Component: TemplateEditor,
      },
      {
        path: "callbacks",
        Component: Callbacks,
      },
      { path: "fornecedores",  
        Component: Fornecedores 
      },
      {
        path: "carteiras/:id",
        Component: PortfolioDetail,
      },
      {
        path: "planejamento",
        Component: Planning,
      },
      {
        path: "carteiras",
        Component: Carteiras,
      },
      {
        path: "prompt-n8n",
        Component: PromptN8N,
      },
      {
        path: "higienizacao",
        Component: Hygienization,
      },
      {
        path: "relatorios",
        Component: Reports,
      },
      {
        path: "administracao",
        Component: Administration,
      },
      {
        path: "auditoria",
        Component: Audit,
      },
      {
        path: "configuracoes",
        Component: Settings,
      },
    ],
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
