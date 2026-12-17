export type Status = "concluído" | "em andamento" | "arquivado";
export type Projeto = {
  titulo: string; categoria: string; status: Status; problema: string; evidencia: string;
  tags: string[]; repo?: string; demo?: string; destaque?: boolean; exemplo?: boolean;
};
// EDITE: troque pelos seus projetos reais e apague `exemplo: true` para sumir o selo.
export const projetos: Projeto[] = [
  { titulo: "Pipeline CI/CD seguro", categoria: "CI/CD", status: "em andamento", destaque: true, exemplo: true,
    problema: "Vulnerabilidades e dependências inseguras chegando à produção sem revisão.",
    evidencia: "[adicione o resultado: achados, prints do pipeline, link do run]", tags: ["GitHub Actions", "Semgrep", "Trivy"] },
  { titulo: "Hardening de servidor Linux", categoria: "Infra", status: "em andamento", exemplo: true,
    problema: "Configuração padrão expõe serviços e acessos desnecessários.",
    evidencia: "[adicione o antes e depois]", tags: ["Linux", "SSH", "Firewall"] },
  { titulo: "SOC home lab", categoria: "Monitoramento", status: "em andamento", exemplo: true,
    problema: "Falta de visibilidade sobre eventos de segurança nos endpoints.",
    evidencia: "[adicione alertas detectados e prints]", tags: ["Wazuh", "SIEM"] },
  { titulo: "Scanner de secrets", categoria: "AppSec", status: "em andamento", exemplo: true,
    problema: "Chaves e tokens commitados por engano.",
    evidencia: "[adicione o repositório e um caso de teste]", tags: ["Git hooks", "CI"] },
  { titulo: "Home lab de pentest", categoria: "Pentest", status: "em andamento", exemplo: true,
    problema: "Praticar exploração e reporte em ambiente controlado.",
    evidencia: "[adicione um writeup]", tags: ["Kali", "OWASP"] },
  { titulo: "API com OWASP ASVS", categoria: "AppSec", status: "em andamento", exemplo: true,
    problema: "APIs sem uma régua objetiva de requisitos de segurança.",
    evidencia: "[adicione o checklist atendido]", tags: ["ASVS", "API"] },
];
