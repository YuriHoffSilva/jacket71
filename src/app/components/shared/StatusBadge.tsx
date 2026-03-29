import { Badge } from "../ui/badge";

interface StatusBadgeProps {
  status: "ativa" | "inativa" | "pausada" | "teste" | "ativo" | "inativo" | "planejamento" | "concluida";
  className?: string;
}

const statusConfig = {
  ativa: { bg: "bg-[#22C55E]/10", border: "border-[#22C55E]/20", text: "text-[#22C55E]", label: "Ativa" },
  ativo: { bg: "bg-[#22C55E]/10", border: "border-[#22C55E]/20", text: "text-[#22C55E]", label: "Ativo" },
  inativa: { bg: "bg-[#A7A7B0]/10", border: "border-[#A7A7B0]/20", text: "text-[#A7A7B0]", label: "Inativa" },
  inativo: { bg: "bg-[#A7A7B0]/10", border: "border-[#A7A7B0]/20", text: "text-[#A7A7B0]", label: "Inativo" },
  pausada: { bg: "bg-[#F59E0B]/10", border: "border-[#F59E0B]/20", text: "text-[#F59E0B]", label: "Pausada" },
  teste: { bg: "bg-[#3B82F6]/10", border: "border-[#3B82F6]/20", text: "text-[#3B82F6]", label: "Teste" },
  planejamento: { bg: "bg-[#3B82F6]/10", border: "border-[#3B82F6]/20", text: "text-[#3B82F6]", label: "Planejamento" },
  concluida: { bg: "bg-[#22C55E]/10", border: "border-[#22C55E]/20", text: "text-[#22C55E]", label: "Concluída" },
};

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge variant="outline" className={`${config.bg} ${config.border} ${config.text} ${className}`}>
      {config.label}
    </Badge>
  );
}
