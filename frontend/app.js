
const status = document.getElementById("status");
const command = document.getElementById("command");
const send = document.getElementById("send");
const response = document.getElementById("response");
const core = document.getElementById("core");

function titanRespond() {
  const message = command.value.trim();

  if (!message) {
    response.textContent = "TITAN: Digite um comando.";
    return;
  }

  status.textContent = "PROCESSANDO COMANDO...";
  core.classList.add("active");

  const text = message.toLowerCase();

  if (text.includes("olá") || text.includes("oi")) {
    response.textContent = "TITAN: Olá! Estou à sua disposição.";
  } else if (text.includes("seu nome")) {
    response.textContent = "TITAN: Meu nome é THE TITAN.";
  } else if (text.includes("horas")) {
    response.textContent = "TITAN: Agora são " +
      new Date().toLocaleTimeString("pt-BR");
  } else {
    response.textContent =
      "TITAN: Comando recebido. Aguardando integração com IA.";
  }

  status.textContent = "SISTEMA OPERACIONAL";
  command.value = "";

  setTimeout(() => core.classList.remove("active"), 1000);
}

send.addEventListener("click", titanRespond);

command.addEventListener("keydown", (event) => {
  if (event.key === "Enter") titanRespond();
});

console.log("THE TITAN inicializado.");
