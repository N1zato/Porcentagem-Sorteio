const inputsDiv = document.getElementById("inputs");
const addBtn = document.getElementById("addBtn");
const sortearBtn = document.getElementById("sortearBtn");
const porcentagensDiv = document.getElementById("porcentagens");
const resultadoDiv = document.getElementById("resultado");

let totalPessoas = 0;

// Criar 3 iniciais
for (let i = 0; i < 3; i++) {
  adicionarInput();
}

addBtn.addEventListener("click", () => {
  if (totalPessoas < 50) {
    adicionarInput();
  } else {
    alert("Limite máximo de 50 pessoas atingido!");
  }
});

function adicionarInput() {
  totalPessoas++;
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Digite o Nome";
  input.classList.add("nome");
  inputsDiv.appendChild(input);
}

sortearBtn.addEventListener("click", () => {

  const nomesInputs = document.querySelectorAll(".nome");
  const nomes = [];

  nomesInputs.forEach(input => {
    if (input.value.trim() !== "") {
      nomes.push(input.value.trim());
    }
  });

  if (nomes.length < 3) {
    alert("Digite pelo menos 3 nomes!");
    return;
  }

  // Gerar pesos aleatórios
  let pesos = [];
  let soma = 0;

  for (let i = 0; i < nomes.length; i++) {
    let valor = Math.random();
    pesos.push(valor);
    soma += valor;
  }

  // Converter para porcentagem com 1 casa decimal
  let porcentagens = pesos.map(p => (p / soma) * 100);

  porcentagens = porcentagens.map(p => Math.round(p * 10) / 10);

  // Ajuste final para fechar 100.0
  let totalFinal = porcentagens.reduce((a, b) => a + b, 0);
  let diferenca = Math.round((100 - totalFinal) * 10) / 10;
  porcentagens[0] += diferenca;

  // Mostrar porcentagens
  porcentagensDiv.innerHTML = "";
  nomes.forEach((nome, i) => {
    const p = document.createElement("p");
    p.innerText = `${nome}: ${porcentagens[i].toFixed(1).replace('.', ',')}%`;
    porcentagensDiv.appendChild(p);
  });

  resultadoDiv.classList.add("hidden");

  // Suspense
  setTimeout(() => {

    const random = Math.random() * 100;
    let acumulado = 0;
    let vencedorIndex = 0;

    for (let i = 0; i < porcentagens.length; i++) {
      acumulado += porcentagens[i];
      if (random <= acumulado) {
        vencedorIndex = i;
        break;
      }
    }

    document.getElementById("vencedor").innerText = nomes[vencedorIndex];
    document.getElementById("porcentagemVencedor").innerText =
      `${porcentagens[vencedorIndex].toFixed(1).replace('.', ',')}% de chance`;

    resultadoDiv.classList.remove("hidden");

  }, 2000);
});
