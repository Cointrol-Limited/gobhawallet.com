// Verdict types and their plain-language wording (plan §6B.2). No viem, so pages can import it cheaply.

export type Verdict = "OK" | "STOP" | "CAUTION" | "UNKNOWN";
export type Reason =
  | "GOBHA_ACCOUNT"
  | "NOT_CREATED_ON_NETWORK"
  | "UNSUPPORTED_NETWORK"
  | "NOT_A_WALLET"
  | "TESTNET_MIXUP"
  | "NOT_GOBHA_ACCOUNT"
  | "ORDINARY_ADDRESS"
  | "NO_RECORD"
  | "RPC_FAILURE"
  | "INVALID_ADDRESS";

export interface ChainVerdict {
  chainId: number;
  chainName: string;
  verdict: Verdict;
  reason: Reason;
  falconLevel?: number | null;
  createdOn?: string[]; // chain names where it is a Gobha account (for NOT_CREATED_ON_NETWORK / TESTNET_MIXUP)
  contractName?: string;
}

/** Plain-language text for a verdict. Wording: plan §6B.2; reviewed by the owner (D17). */
export function verdictText(v: ChainVerdict): string {
  const lvl = v.falconLevel ? `Falcon-${v.falconLevel}` : "Falcon";
  switch (v.reason) {
    case "GOBHA_ACCOUNT":
      return `It's a Gobha account on ${v.chainName} (${lvl}). Make sure the person you're paying controls it on this network: ask them to confirm in their app.`;
    case "NOT_CREATED_ON_NETWORK":
      return `This wallet is set up on ${listJoin(v.createdOn!)}, but not yet on ${v.chainName}. Don't send on ${v.chainName} until it is. Ask the owner to add this network in Gobha first, or pay on a network where it exists.`;
    case "UNSUPPORTED_NETWORK":
      return `Gobha accounts don't exist on ${v.chainName}. Anything sent here may be lost.`;
    case "NOT_A_WALLET":
      return `This is a contract (${v.contractName}), not someone's wallet. Sending tokens here will very likely lose them.`;
    case "TESTNET_MIXUP":
      return `This address is a Gobha account on ${listJoin(v.createdOn!)}, which ${v.createdOn!.length > 1 ? "are" : "is"} a different kind of network from ${v.chainName}. Test coins have no value, and an account on a test network doesn't mean the account exists on a real one (or the reverse).`;
    case "NOT_GOBHA_ACCOUNT":
      return `This is some other smart contract or smart wallet. Gobha can't tell you who controls it on ${v.chainName}.`;
    case "ORDINARY_ADDRESS":
      return `This looks like an ordinary wallet address, usually controlled by the same key on every EVM network. Confirm with the owner which network they expect.`;
    case "NO_RECORD":
      return `There's no record of this address on ${v.chainName} yet. That's normal for a new address, but nothing here confirms who controls it.`;
    case "RPC_FAILURE":
      return `Couldn't check ${v.chainName}. Don't rely on this answer.`;
    case "INVALID_ADDRESS":
      return `That isn't a valid address. An address is 0x followed by 40 letters and numbers (0–9, a–f).`;
  }
}

function listJoin(a: string[]) {
  return a.length <= 1 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
}

