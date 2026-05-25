const poluicao = document.getElementById("poluicao");
const desmatamento = document.getElementById("desmatamento");
const reciclagem = document.getElementById("reciclagem");

const temperatura = document.getElementById("temperatura");
const mar = document.getElementById("mar");
const qualidade = document.getElementById("qualidade");
const planet = document.getElementById("planet");
const message = document.getElementById("message");

function atualizar() {

  const p = Number(poluicao.value);
  const d = Number(desmatamento.value);
  const r = Number(reciclagem.value);

  document.getElementById("poluicaoValue").innerText = p;
  document.getElementById("desmatamentoValue").innerText = d;
  document.getElementById("reciclagemValue").innerText = r;

  let temp = (p * 0.5 + d * 0.4 - r * 0.3) / 10;
  let nivelMar = (p + d - r) / 2;
  let ambiental = 100 - (p + d)/2 + r/2;

  if (ambiental < 0) ambiental = 0;
  if (ambiental > 100) ambiental = 100;

  temperatura.innerText = temp.toFixed(1);
  mar.innerText = nivelMar.toFixed(0);
  qualidade.innerText = ambiental.toFixed(0);

  // Mudança visual do planeta
  if (ambiental > 70) {
    planet.style.background =
      "radial-gradient(circle, #2ecc71, #27ae60)";
    message.innerText =
      "🌱 O planeta está saudável!";
  }
  else if (ambiental > 40) {
    planet.style.background =
      "radial-gradient(circle, #f1c40f, #f39c12)";
    message.innerText =
      "⚠️ O planeta está em alerta!";
  }
  else {
    planet.style.background =
      "radial-gradient(circle, #e74c3c, #c0392b)";
    message.innerText =
      "🔥 Alto risco ambiental!";
  }
}

poluicao.addEventListener("input", atualizar);
desmatamento.addEventListener("input", atualizar);
reciclagem.addEventListener("input", atualizar);

atualizar();