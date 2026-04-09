let logs = [];
let rcpTime = 120;
let totalTime = 0;
let rcpInterval, totalInterval;
let currentDoctor = "Não definido";

let audioBeat = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-heart-beat-1372.mp3");
audioBeat.volume = 0.3;

function speak(text) {
  const msg = new SpeechSynthesisUtterance(text);
  msg.lang = "pt-BR";
  speechSynthesis.speak(msg);
}

function changeDoctor() {
  const nome = prompt("Nome do médico:");

  if (nome && nome.trim() !== "") {
    currentDoctor = nome;
    document.getElementById("doctor-name").innerText = nome;

    logEvent(`👩🏻‍⚕️ Médico alterado: ${nome}`);
  }
}

function startRCP() {
  clearInterval(rcpInterval);
  rcpTime = 120;

  logEvent("Novo ciclo de RCP iniciado");
  speak("Iniciar RCP");

  audioBeat.loop = true;
  audioBeat.play();

  if (!totalInterval) {
    totalInterval = setInterval(() => {
      totalTime++;
      document.getElementById("total-timer").innerText = formatSeconds(totalTime);
    }, 1000);
  }

  rcpInterval = setInterval(() => {
    rcpTime--;
    const el = document.getElementById("rcp-timer");

    el.innerText = formatSeconds(rcpTime);

    if (rcpTime <= 10 && rcpTime > 0) {
      el.classList.add("text-orange-500");
    }

    if (rcpTime === 10) {
      speak("Atenção, 10 segundos");
    }

    if (rcpTime <= 0) {
      el.classList.remove("text-blue-600");
      el.classList.add("text-red-600", "active-pulse");

      document.body.classList.add("alerta");

      speak("Trocar compressor");
    }

  }, 1000);
}

function formatSeconds(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
}

function logEvent(msg) {
  const time = new Date().toLocaleTimeString("pt-BR");
  logs.unshift({ time, msg });

  speak(msg);

  updateTimeline();
}

function updateTimeline() {
  const container = document.getElementById("timeline");

  container.innerHTML = logs.map(log => `
    <div class="flex items-start bg-white p-3 rounded-lg shadow border-l-4 border-blue-400">
      <span class="text-xs font-mono text-gray-400 mr-3">${log.time}</span>
      <span class="text-sm font-semibold text-gray-700">${log.msg}</span>
    </div>
  `).join("");
}

function logShock() {
  const j = prompt("Energia (Joules):", "200");
  if (j) {
    logEvent(`Choque aplicado: ${j} Joules`);
    speak("Choque aplicado");
  }
}

/* PWA */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}