// ---- settings you can change ----
const DISCORD = "";        // paste your invite link here to show the Discord tile
const WHITELISTED = true;  // set to false once anyone can join

const discord = document.getElementById("discord");
if (DISCORD) { discord.href = DISCORD; discord.hidden = false; }
document.getElementById("whitelist").hidden = !WHITELISTED;

const toast = document.getElementById("toast");
let timer;
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const box = document.createElement("textarea");
    box.value = text;
    document.body.append(box);
    box.select();
    const ok = document.execCommand("copy");
    box.remove();
    return ok;
  }
}
for (const el of document.querySelectorAll("[data-copy]")) {
  el.addEventListener("click", async () => {
    const ok = await copy(el.dataset.copy);
    toast.textContent = ok ? "Copied " + el.dataset.copy : "Couldn't copy. The text is: " + el.dataset.copy;
    toast.classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("on"), 1800);
  });
}

// Live status. Uses the free mcstatus.io service, which refreshes about once a minute.
const status = document.getElementById("status");
function showStatus(state, text) {
  status.dataset.state = state;
  if (status.textContent !== text) status.textContent = text;
}
async function checkStatus() {
  try {
    const res = await fetch("https://api.mcstatus.io/v2/status/java/play.dogblip.site", { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    if (data.online) showStatus("online", `Online · ${data.players.online}/${data.players.max} playing`);
    else showStatus("offline", "Offline");
  } catch {
    showStatus("unknown", "Status unavailable");
  }
}
checkStatus();
setInterval(() => { if (!document.hidden) checkStatus(); }, 60000);
