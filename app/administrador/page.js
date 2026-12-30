import AreaDoPerfil from "@/components/AreaDoPerfil";

export const dynamic = "force-dynamic";

export default function PaginaAdministrador() {
  return (
    <AreaDoPerfil
      perfil="Administrador"
      titulo="Área do Administrador"
      opcoes={[
        { texto: "Utilizadores e perfis", href: "/administrador/utilizadores" },
        { texto: "Turnos, cursos e classes", href: "/administrador/estrutura/turnos" },
        { texto: "Turmas", href: "/administrador/turmas" },
      ]}
    />
  );
}
