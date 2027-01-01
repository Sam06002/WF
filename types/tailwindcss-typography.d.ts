declare module "@tailwindcss/typography" {
  import plugin from "tailwindcss/plugin";

  type Options = { className?: string; target?: "modern" | "legacy" };
  const typography: ReturnType<typeof plugin.withOptions<Options | undefined>>;
  export default typography;
}
