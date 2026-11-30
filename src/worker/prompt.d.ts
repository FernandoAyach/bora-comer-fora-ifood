// Arquivos importados como texto pelo Vite (os prompts em docs/prompts).
declare module "*.md?raw" {
  const texto: string;
  export default texto;
}
