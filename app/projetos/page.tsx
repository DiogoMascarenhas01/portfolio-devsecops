import { Projects } from "@/components/projects";
import { Section } from "@/components/sections";
export const metadata = { title: "Projetos" };
export default function Page() {
  return <Section h1 rotulo="Artefatos" titulo="Projetos de segurança"><Projects completo /></Section>;
}
