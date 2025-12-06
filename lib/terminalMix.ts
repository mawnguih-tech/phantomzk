import { generateHash } from "@/lib/generateHash";
import type { CommandAPI } from "@/lib/commandHandler";

type MixParams = {
  amount: number;
  route: string;
  destination: string;
  api: CommandAPI;
};

export async function terminalMix({
  amount,
  route,
  destination,
  api,
}: MixParams) {
  if (!amount || !route || !destination) {
    api.print("> ERROR: missing parameters");
    return;
  }

  api.print("> preparing mix transaction...");

  const sequence = [
    "verifying wallet ownership...",
    "checking balance...",
    "validating destination address...",
    "deploying phantom decoys...",
    "analyzing trace vectors...",
    "generating obfuscation hash...",
    "encrypting relay shard pattern...",
    `routing via ${route.toUpperCase()}...`,
  ];

  for (let step of sequence) {
    await new Promise((res) => setTimeout(res, 500));
    api.print("> " + step);
  }

  await new Promise((res) => setTimeout(res, 500));
  const hash = generateHash(48);

  api.print("> STATUS: COMPLETE");
  api.print("> mixed_tx: " + hash);
}
