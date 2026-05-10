export function generateHp(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash << 5) - hash + name.charCodeAt(i);
    hash |= 0;
  }
  const bucket = Math.abs(hash) % 15;
  return (bucket + 6) * 10; // 60–200 in steps of 10
}
