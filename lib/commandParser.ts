export function parseCommand(input: string) {
  const parts = input.split(" ").filter(Boolean);

  if (parts.length === 0) return null;

  const cmd = parts[0];
  const args: string[] = [];
  const flags: Record<string, string | boolean> = {};

  for (let i = 1; i < parts.length; i++) {
    if (parts[i].startsWith("--")) {
      const [flag, value] = parts[i].substring(2).split("=");

      // If flag has no "=value", treat it as a boolean flag
      flags[flag] = value !== undefined ? value : true;
    } else {
      args.push(parts[i]);
    }
  }

  return { cmd, args, flags };
}
