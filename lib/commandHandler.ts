import { parseCommand } from "./commandParser";

export type CommandAPI = {
  print: (msg: string) => void;
  walletStatus: () => void;
  generateStealthWallet: () => void;
  listStealth: () => void;
  inspectRoute: (name: string) => void;
  clearLogs: () => void;
  runMix: (params: {
    amount: number;
    route: string;
    destination: string;
  }) => void;
};

export function handleCommand(input: string, api: CommandAPI) {
  const parsed = parseCommand(input);
  if (!parsed) return api.print("> invalid command");

  const { cmd, args, flags } = parsed;

  // Normalize flags so TypeScript is happy
  const safeRoute =
    typeof flags.route === "string" ? flags.route : "";
  const safeTo =
    typeof flags.to === "string" ? flags.to : "";

  switch (cmd) {
    case "help":
      api.print("> available commands:");
      api.print("  mix <amount> --route=<r> --to=<addr>");
      api.print("  vault generate");
      api.print("  vault list");
      api.print("  route inspect <name>");
      api.print("  logs clear");
      api.print("  wallet status");
      return;

    case "wallet":
      if (args[0] === "status") {
        api.walletStatus();
      }
      return;

    case "vault":
      if (args[0] === "generate") return api.generateStealthWallet();
      if (args[0] === "list") return api.listStealth();
      return api.print("> invalid vault command");

    case "route":
      if (args[0] === "inspect" && args[1]) {
        return api.inspectRoute(args[1]);
      }
      return api.print("> invalid route command");

    case "logs":
      if (args[0] === "clear") return api.clearLogs();
      return api.print("> invalid logs command");

    case "mix":
      return api.runMix({
        amount: Number(args[0]) || 0,
        route: safeRoute,
        destination: safeTo,
      });

    default:
      return api.print("> unknown command");
  }
}
