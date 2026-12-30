/* A mirrored five-column pixel portrait, generated entirely from the alias. */
export function AliasAvatar({ alias, small = false }: { alias: string; small?: boolean }) {
  let seed = 2166136261;
  for (const letter of alias) seed = Math.imul(seed ^ letter.charCodeAt(0), 16777619);
  const pixels: React.ReactNode[] = [];
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 5; x++) {
      if ((seed >>> (y * 3 + Math.min(x, 4 - x))) & 1) {
        pixels.push(<rect key={y * 5 + x} x={x + 2} y={y + 2} width="1" height="1" />);
      }
    }
  }
  return <svg className={"alias-avatar" + (small ? " small" : "")} aria-hidden="true" viewBox="0 0 9 9" fill="currentColor">{pixels}</svg>;
}
