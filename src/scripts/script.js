// --- Estado para armazenar os agendamentos ---
const agendamentos = {}; 
// Estrutura: agendamentos["2025-10-20"] = [{ hora: "09:00", cliente: "João" }]

const inputData = document.querySelector("#date");
const inputCliente = document.querySelector("#client");
const listaHoras = document.querySelectorAll(".hour");
const form = document.querySelector(".form");

// Listas por período
const listaManha = document.querySelector("#period-morning");
const listaTarde = document.querySelector("#period-afternoon");
const listaNoite = document.querySelector("#period-night");

let horaSelecionada = null;

// --- Selecionar horário ---
listaHoras.forEach((li) => {
  li.addEventListener("click", () => {
    if (li.classList.contains("hour-unavailable")) return; // não clica em indisponível

    // remover seleção anterior
    listaHoras.forEach((h) => h.classList.remove("hour-selected"));

    li.classList.add("hour-selected");
    horaSelecionada = li.getAttribute("value");
  });
});

// --- Submeter formulário ---
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = inputData.value;
  const cliente = inputCliente.value.trim();

  if (!data || !cliente || !horaSelecionada) {
    alert("Preencha todos os campos e selecione um horário.");
    return;
  }

  // criar lista para um dia se não existir
  if (!agendamentos[data]) agendamentos[data] = [];

  // impedir duplicidade
  const jaExiste = agendamentos[data].some(
    (item) => item.hora === horaSelecionada
  );

  if (jaExiste) {
    alert("Esse horário já está agendado nesta data.");
    return;
  }

  // salvar agendamento
  agendamentos[data].push({
    hora: horaSelecionada,
    cliente,
  });

  atualizarLista(data);
  limparForm();
});

// --- Atualizar interface de agendamentos ---
function atualizarLista(data) {
  listaManha.innerHTML = "";
  listaTarde.innerHTML = "";
  listaNoite.innerHTML = "";

  const doDia = agendamentos[data] || [];

  doDia.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${item.hora}</strong>
      <span>${item.cliente}</span>
      <img src="./src/assets/cancel.svg" alt="Cancelar" class="cancel-icon" />
    `;

    // botão excluir
    li.querySelector("img").addEventListener("click", () => {
      removerAgendamento(data, item.hora);
    });

    const hora = item.hora.split(":")[0];
    const h = Number(hora);

    if (h >= 9 && h <= 12) listaManha.appendChild(li);
    else if (h >= 13 && h <= 18) listaTarde.appendChild(li);
    else listaNoite.appendChild(li);
  });

  marcarIndisponiveis(data);
}

// --- Remover agendamento ---
function removerAgendamento(data, hora) {
  agendamentos[data] = agendamentos[data].filter((a) => a.hora !== hora);
  atualizarLista(data);
}

// --- limpar formulário ---
function limparForm() {
  inputCliente.value = "";
  listaHoras.forEach((h) => h.classList.remove("hour-selected"));
  horaSelecionada = null;
}

// --- quando a data muda ---
inputData.addEventListener("change", () => {
  const data = inputData.value;
  atualizarLista(data);
});

// --- marcar horários indisponíveis ao selecionar data ---
function marcarIndisponiveis(data) {
  listaHoras.forEach((li) => {
    const hora = li.getAttribute("value");

    if (!hora) return;

    const ocupado =
      agendamentos[data]?.some((ag) => ag.hora === hora) || false;

    li.classList.remove("hour-unavailable");

    if (ocupado) {
      li.classList.add("hour-unavailable");
    }
  });
}
