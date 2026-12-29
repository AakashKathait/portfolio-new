// Only production builds may copy a verified Expo release into public storage.
// The file stays available after EAS expires its temporary build artifact.
import { createHash } from "node:crypto";
import { writeFile } from "node:fs/promises";
import { list, put } from "@vercel/blob";

async function publish() {
  const source = process.env.KATORIRUN_APK_URL;
  if (!source || process.env.VERCEL_ENV !== "production") return null;
  if (!/^https:\/\/expo\.dev\/artifacts\/eas\/[\w-]+\.apk$/.test(source)) {
    throw new Error("Expected a direct Expo APK URL");
  }
  const sha256 = process.env.KATORIRUN_APK_SHA256;
  const version = process.env.KATORIRUN_APK_VERSION;
  if (!/^[a-f0-9]{64}$/.test(sha256 ?? "") || !/^\d+\.\d+\.\d+$/.test(version ?? "")) {
    throw new Error("Missing verified release version or SHA-256");
  }

  const pathname = `android/KatoriRun-${version}-${sha256.slice(0, 16)}.apk`;
  const { blobs } = await list({ prefix: pathname });
  const existing = blobs.find((file) => file.pathname === pathname);
  if (existing) return { url: existing.downloadUrl, size: existing.size, sha256, version };

  const response = await fetch(source, { signal: AbortSignal.timeout(120000) });
  if (!response.ok) throw new Error(`Expo download failed with HTTP ${response.status}`);
  const apk = Buffer.from(await response.arrayBuffer());
  if (createHash("sha256").update(apk).digest("hex") !== sha256) {
    throw new Error("The APK does not match the verified release");
  }
  const file = await put(pathname, apk, {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: false,
    contentType: "application/vnd.android.package-archive",
    multipart: true,
  });
  return { url: file.downloadUrl, size: apk.length, sha256, version };
}

const release = await publish();
await writeFile("public/katorirun-release.json", JSON.stringify(release));
