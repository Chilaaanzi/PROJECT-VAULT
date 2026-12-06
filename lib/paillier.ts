import { generateRandomKeys, PublicKey, PrivateKey } from "paillier-bigint";
import fs from "fs";
import path from "path";

const keyFile = path.resolve("./paillier-keys.json");
let pub: PublicKey;
let priv: PrivateKey;

// Load or generate keys
async function initKeys() {
  if (fs.existsSync(keyFile)) {
    const raw = JSON.parse(fs.readFileSync(keyFile, "utf-8"));
    // rebuild PublicKey
    pub = new PublicKey(BigInt(raw.pub.n), BigInt(raw.pub.g));
    // rebuild PrivateKey using pub.n (not pub)
    priv = new PrivateKey(BigInt(raw.priv.lambda), BigInt(raw.priv.mu), pub);
  } else {
    const { publicKey, privateKey } = await generateRandomKeys(1024);
    pub = publicKey;
    priv = privateKey;
    fs.writeFileSync(
      keyFile,
      JSON.stringify({
        pub: { n: pub.n.toString(), g: pub.g.toString() },
        priv: { lambda: priv.lambda.toString(), mu: priv.mu.toString() },
      }),
    );
  }
}

const initPromise = initKeys();

// Encrypt a number
export async function encryptNumber(n: number | string) {
  await initPromise;
  const text = String(n).trim();
  if (!/^\d+$/.test(text)) {
    throw new Error("Value must be a non-negative integer");
  }
  const val = BigInt(text);
  return pub.encrypt(val).toString();
}

// Decrypt a number
export async function decryptNumber(c: string) {
  await initPromise;
  try {
    const val = BigInt(c);
    return priv.decrypt(val).toString();
  } catch (err) {
    console.error("Decryption failed", err);
    return null;
  }
}
