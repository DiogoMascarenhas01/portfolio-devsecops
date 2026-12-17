export type Certificacao = { nome: string; emissor: string; data: string; badge?: string; url?: string };
// Array vazio = a seção não aparece no site.
// Exemplo: { nome: "Nome", emissor: "Emissor", data: "dez/2026", badge: "/badges/arquivo.png", url: "https://..." }
export const certificacoes: Certificacao[] = [];
