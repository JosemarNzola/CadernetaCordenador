import AreaDoPerfil from "@/components/AreaDoPerfil";

export const dynamic = "force-dynamic";

export default function PaginaCoordenador() {
  return (
    <AreaDoPerfil
      perfil="Coordenador"
      titulo="Área do Coordenador de Turno"
      opcoes={["Alunos", "Ocorrências", "Medidas", "Encarregados de educação", "Relatórios"]}
    />
  );
}
