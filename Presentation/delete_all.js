/**
 * Usage:
 *   node delete_all.js [apiBaseUrl] [--match=substring] [--dry-run] [--yes]
 *
 * Examples:
 *   # Dry-run: show count and list of IDs that would be deleted
 *   node delete_all.js http://localhost:5122 --dry-run
 *
 *   # Delete only contacts with "Silva" in name, confirm interactively
 *   node delete_all.js http://localhost:5122 --match=Silva
 *
 *   # Delete all contacts without interactive confirmation
 *   node delete_all.js http://localhost:5122 --yes
 */

const fs = require("fs");
const path = require("path");
const readline = require("readline");

const argv = process.argv.slice(2);
const apiBaseArg = argv.find(a => !a.startsWith("--") && !a.includes("="));
const apiBase = (apiBaseArg && apiBaseArg.trim()) || "http://localhost:5122";
const argFlags = {};
argv.forEach(a => {
  if (a.startsWith("--")) {
    const [k, v] = a.includes("=") ? a.split("=") : [a, "true"];
    argFlags[k.replace(/^--/, "")] = v;
  }
});
const matchSubstring = argFlags.match || null;
const dryRun = argFlags["dry-run"] === "true" || argFlags["dry-run"] === true;
const forceYes = argFlags.yes === "true" || argFlags.yes === true;

const endpointGet = `${apiBase.replace(/\/$/, "")}/api/customers`;
const endpointBatch = `${apiBase.replace(/\/$/, "")}/api/customers/batch`;

async function getFetch() {
  if (typeof fetch === "function") return fetch;
  try {
    const nodeFetch = await import("node-fetch");
    return nodeFetch.default;
  } catch (e) {
    console.error("Fetch is not available. Install node-fetch (npm install node-fetch@3) or use Node >= 18.");
    process.exit(1);
  }
}

function chunkArray(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function askYesNo(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise(resolve => {
    rl.question(question + " (y/N): ", answer => {
      rl.close();
      resolve(/^y(es)?$/i.test(answer));
    });
  });
}

(async () => {
  const fetch = await getFetch();

  console.log(`Fetching contacts from ${endpointGet} ...`);
  let list;
  try {
    const res = await fetch(endpointGet);
    if (!res.ok) {
      const txt = await res.text();
      console.error(`Failed to fetch contacts: ${res.status} ${res.statusText}\n${txt}`);
      process.exit(1);
    }
    list = await res.json();
    if (!Array.isArray(list)) {
      console.error("Unexpected response: expected an array of customers.");
      process.exit(1);
    }
  } catch (err) {
    console.error("Network or fetch error:", err);
    process.exit(1);
  }

  const normalizedMatch = matchSubstring ? String(matchSubstring).toLowerCase() : null;
  const candidates = list.filter(c => {
    if (!normalizedMatch) return true;
    const fn = String(c.firstName ?? "").toLowerCase();
    const ln = String(c.lastName ?? "").toLowerCase();
    return fn.includes(normalizedMatch) || ln.includes(normalizedMatch);
  });

  if (candidates.length === 0) {
    console.log("No contacts matched the criteria. Nothing to delete.");
    process.exit(0);
  }

  const ids = candidates.map(c => c.id).filter(Boolean);
  console.log(`Found ${candidates.length} contact(s) matching${normalizedMatch ? ` "${matchSubstring}"` : " (all)"}.`);
  console.log("Sample (up to 10):");
  candidates.slice(0, 10).forEach(c => {
    console.log(`  id=${c.id}  name="${c.firstName} ${c.lastName}"  phone="${c.phoneNumber ?? ""}"`);
  });

  if (dryRun) {
    console.log("\nDry-run mode: no changes made. To actually delete pass --yes (or answer yes to prompt).");
    console.log(`IDs to delete (${ids.length}):`, ids.slice(0, 200));
    process.exit(0);
  }

  if (!forceYes) {
    const ok = await askYesNo(`Proceed to DELETE ${ids.length} contact(s) from ${apiBase}?`);
    if (!ok) {
      console.log("Aborted by user.");
      process.exit(0);
    }
  }

  const chunkSize = 200;
  const batches = chunkArray(ids, chunkSize);
  for (let i = 0; i < batches.length; i++) {
    const payload = { DeletedIds: batches[i] };
    try {
      const res = await fetch(endpointBatch, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const text = await res.text();
      if (!res.ok) {
        console.error(`Server returned error on batch ${i + 1}/${batches.length}: ${res.status} ${res.statusText}`);
        try {
          console.error("Server response:", JSON.stringify(JSON.parse(text), null, 2));
        } catch (e) {
          console.error(text);
        }
        process.exit(1);
      } else {
        try {
          const parsed = JSON.parse(text);
          console.log(`Batch ${i + 1}/${batches.length} deleted ${batches[i].length} ids, server returned ${Array.isArray(parsed) ? parsed.length : "ok"}.`);
        } catch {
          console.log(`Batch ${i + 1}/${batches.length} deleted ${batches[i].length} ids.`);
        }
      }
    } catch (err) {
      console.error("Network or fetch error while deleting:", err);
      process.exit(1);
    }
  }

  console.log("Deletion finished.");
})();
