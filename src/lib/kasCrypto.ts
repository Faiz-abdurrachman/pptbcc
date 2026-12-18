export type TxType = "MASUK" | "KELUAR";

export interface Web3Block {
  index: number;
  timestamp: string;
  txType: TxType;
  category: string;
  note: string;
  amount: number;
  signerAddress: string;
  authMode: "browser-ecdsa" | "metamask-sign" | "sepolia-onchain";
  signature: string;
  sepoliaTxHash?: string;
  correctionOfBlock?: number;
  prevHash: string;
  hash: string;
}

export interface ChainValidationItem {
  index: number;
  expectedHash: string;
  actualHash: string;
  hashMatches: boolean;
  prevLinkMatches: boolean;
  valid: boolean;
}

export interface BrowserWallet {
  address: string;
  publicKeyHex: string;
  privateKey: CryptoKey | null;
}

export interface EthereumProvider {
  isMetaMask?: boolean;
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  on?: (event: string, handler: (...args: unknown[]) => void) => void;
  removeListener?: (event: string, handler: (...args: unknown[]) => void) => void;
}

export function getEthereumProvider(): EthereumProvider | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as { ethereum?: EthereumProvider };
  return win.ethereum ?? null;
}

export function formatRupiah(amount: number): string {
  const abs = Math.abs(Math.round(amount));
  const formatted = new Intl.NumberFormat("id-ID").format(abs);
  return amount < 0 ? `-Rp ${formatted}` : `Rp ${formatted}`;
}

export function shortHash(hash: string, lead = 8, tail = 6): string {
  if (hash.length <= lead + tail + 3) return hash;
  return `${hash.slice(0, lead)}...${hash.slice(-tail)}`;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function utf8ToHex(text: string): string {
  const bytes = new TextEncoder().encode(text);
  return `0x${bytesToHex(bytes)}`;
}

// Pure JS fallback SHA-256 (FIPS 180-4) so real SHA-256 works even over non-HTTPS LAN IPs
function sha256Fallback(message: string): string {
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);
  const bytes = new TextEncoder().encode(message);
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((n) => n.toString(16).padStart(8, "0"))
    .join("");
}

export async function sha256Hex(message: string): Promise<string> {
  if (typeof window !== "undefined" && window.crypto?.subtle) {
    const data = new TextEncoder().encode(message);
    const digest = await window.crypto.subtle.digest("SHA-256", data);
    return bytesToHex(new Uint8Array(digest));
  }
  return sha256Fallback(message);
}

export async function createBrowserWallet(): Promise<BrowserWallet> {
  if (typeof window !== "undefined" && window.crypto?.subtle) {
    try {
      const keyPair = await window.crypto.subtle.generateKey(
        { name: "ECDSA", namedCurve: "P-256" },
        true,
        ["sign", "verify"]
      );
      const rawPub = new Uint8Array(await window.crypto.subtle.exportKey("raw", keyPair.publicKey));
      const publicKeyHex = bytesToHex(rawPub);
      const addrHash = await sha256Hex(publicKeyHex);
      return {
        address: `0x${addrHash.slice(0, 40)}`,
        publicKeyHex,
        privateKey: keyPair.privateKey,
      };
    } catch {
      // Fallback below
    }
  }
  const seed = `${Date.now()}-${Math.random()}`;
  const hash = await sha256Hex(seed);
  return {
    address: `0x${hash.slice(0, 40)}`,
    publicKeyHex: hash,
    privateKey: null,
  };
}

export async function signWithBrowserWallet(
  wallet: BrowserWallet,
  payload: string
): Promise<string> {
  if (typeof window !== "undefined" && window.crypto?.subtle && wallet.privateKey) {
    const sigBuf = await window.crypto.subtle.sign(
      { name: "ECDSA", hash: "SHA-256" },
      wallet.privateKey,
      new TextEncoder().encode(payload)
    );
    return `0x${bytesToHex(new Uint8Array(sigBuf)).slice(0, 64)}`;
  }
  const fallbackSig = await sha256Hex(`${wallet.address}:${payload}`);
  return `0x${fallbackSig}`;
}

export function buildBlockPayload(block: Omit<Web3Block, "hash">): string {
  return JSON.stringify({
    index: block.index,
    timestamp: block.timestamp,
    txType: block.txType,
    category: block.category,
    note: block.note,
    amount: block.amount,
    signerAddress: block.signerAddress,
    authMode: block.authMode,
    signature: block.signature,
    sepoliaTxHash: block.sepoliaTxHash ?? "",
    correctionOfBlock: block.correctionOfBlock ?? null,
    prevHash: block.prevHash,
  });
}

export async function computeBlockHash(block: Omit<Web3Block, "hash">): Promise<string> {
  const hex = await sha256Hex(buildBlockPayload(block));
  return `0x${hex}`;
}

export async function validateChain(blocks: Web3Block[]): Promise<ChainValidationItem[]> {
  const results: ChainValidationItem[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const { hash, ...rest } = b;
    const expectedHash = await computeBlockHash(rest);
    const hashMatches = expectedHash === hash;
    const prevLinkMatches = i === 0 ? b.prevHash === "0x" + "0".repeat(64) : b.prevHash === blocks[i - 1].hash;
    const prevValid = i === 0 ? true : results[i - 1].valid;
    results.push({
      index: b.index,
      expectedHash,
      actualHash: hash,
      hashMatches,
      prevLinkMatches,
      valid: hashMatches && prevLinkMatches && prevValid,
    });
  }
  return results;
}

export async function createInitialWeb3Chain(signerAddress: string): Promise<Web3Block[]> {
  const genesisPrev = "0x" + "0".repeat(64);
  const seedEntries: Array<{
    timestamp: string;
    txType: TxType;
    category: string;
    note: string;
    amount: number;
  }> = [
    {
      timestamp: "2026-12-18 09:00:00",
      txType: "MASUK",
      category: "Iuran Kas",
      note: "Iuran kas mingguan kelas Informatika (10 mahasiswa)",
      amount: 250000,
    },
    {
      timestamp: "2026-12-18 10:15:00",
      txType: "KELUAR",
      category: "Perlengkapan",
      note: "Beli 2 spidol papan tulis dan penghapus",
      amount: 25000,
    },
    {
      timestamp: "2026-12-18 11:30:00",
      txType: "MASUK",
      category: "Donasi",
      note: "Dana konsumsi Study Jam dari HIMA",
      amount: 150000,
    },
  ];

  const blocks: Web3Block[] = [];
  for (let i = 0; i < seedEntries.length; i++) {
    const item = seedEntries[i];
    const prevHash = i === 0 ? genesisPrev : blocks[i - 1].hash;
    const sigSeed = await sha256Hex(`seed:${i}:${item.note}:${item.amount}:${signerAddress}`);
    const draft: Omit<Web3Block, "hash"> = {
      index: i + 1,
      timestamp: item.timestamp,
      txType: item.txType,
      category: item.category,
      note: item.note,
      amount: item.amount,
      signerAddress,
      authMode: "browser-ecdsa",
      signature: `0x${sigSeed}`,
      prevHash,
    };
    const hash = await computeBlockHash(draft);
    blocks.push({ ...draft, hash });
  }
  return blocks;
}

export const SEPOLIA_CHAIN_ID = "0xaa36a7";

export async function connectMetaMask(): Promise<{ address: string; chainId: string }> {
  const eth = getEthereumProvider();
  if (!eth) {
    throw new Error("MetaMask belum terpasang di browser ini.");
  }
  const accounts = (await eth.request({ method: "eth_requestAccounts" })) as string[];
  if (!accounts || accounts.length === 0) {
    throw new Error("Tidak ada akun dompet yang dipilih.");
  }
  const chainId = (await eth.request({ method: "eth_chainId" })) as string;
  return { address: accounts[0], chainId };
}

export async function switchToSepolia(): Promise<void> {
  const eth = getEthereumProvider();
  if (!eth) throw new Error("MetaMask belum terpasang.");
  await eth.request({
    method: "wallet_switchEthereumChain",
    params: [{ chainId: SEPOLIA_CHAIN_ID }],
  });
}

export async function signRecordWithMetaMask(
  address: string,
  message: string
): Promise<string> {
  const eth = getEthereumProvider();
  if (!eth) throw new Error("MetaMask belum terpasang.");
  const sig = (await eth.request({
    method: "personal_sign",
    params: [utf8ToHex(message), address],
  })) as string;
  return sig;
}

export async function sendSepoliaRecordTx(
  address: string,
  memoPayload: string
): Promise<string> {
  const eth = getEthereumProvider();
  if (!eth) throw new Error("MetaMask belum terpasang.");
  const chainId = (await eth.request({ method: "eth_chainId" })) as string;
  if (chainId.toLowerCase() !== SEPOLIA_CHAIN_ID) {
    await switchToSepolia();
  }
  const txHash = (await eth.request({
    method: "eth_sendTransaction",
    params: [
      {
        from: address,
        to: address,
        value: "0x0",
        data: utf8ToHex(memoPayload),
      },
    ],
  })) as string;
  return txHash;
}
