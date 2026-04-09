import { db, ref, push, set } from "./firebase.js";

window.exportToFirebase = async function () {

  if (logs.length === 0) {
    alert("Sem dados.");
    return;
  }

  const confirmacao = confirm("Salvar atendimento?");

  if (confirmacao) {
    const novo = push(ref(db, "atendimentos"));

    await set(novo, {
      data: new Date().toLocaleDateString("pt-BR"),
      hora: new Date().toLocaleTimeString("pt-BR"),
      medico: currentDoctor,
      duracao_total: document.getElementById("total-timer").innerText,
      eventos: logs
    });

    alert("Salvo!");
    location.reload();
  }
};