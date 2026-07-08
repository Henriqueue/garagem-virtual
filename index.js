const readline = require("readline");
const Garagem = require("./Garagem");
const Carro = require("./models/Carro");
const Moto = require("./models/Moto");
const Caminhao = require("./models/Caminhao");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const garagem = new Garagem();

function perguntar(pergunta) {
  return new Promise((resolve) => rl.question(pergunta, resolve));
}

function mostrarMenu() {
  console.log("\n===== GARAGEM VIRTUAL =====");
  console.log("1 - Cadastrar veículo");
  console.log("2 - Listar veículos");
  console.log("3 - Remover veículo");
  console.log("4 - Sair");
  console.log("============================");
}

async function cadastrarVeiculo() {
  console.log("\nTipo de veículo:");
  console.log("1 - Carro");
  console.log("2 - Moto");
  console.log("3 - Caminhão");
  const tipo = await perguntar("Escolha o tipo: ");

  const placa = await perguntar("Placa: ");
  const marca = await perguntar("Marca: ");
  const modelo = await perguntar("Modelo: ");
  const ano = await perguntar("Ano: ");

  try {
    let veiculo;

    if (tipo === "1") {
      const numPortas = await perguntar("Número de portas: ");
      veiculo = new Carro({ placa, marca, modelo, ano, numPortas: Number(numPortas) });
    } else if (tipo === "2") {
      const cilindrada = await perguntar("Cilindrada (cc): ");
      veiculo = new Moto({ placa, marca, modelo, ano, cilindrada: Number(cilindrada) });
    } else if (tipo === "3") {
      const capacidade = await perguntar("Capacidade de carga (toneladas): ");
      veiculo = new Caminhao({
        placa,
        marca,
        modelo,
        ano,
        capacidadeCargaTon: Number(capacidade),
      });
    } else {
      console.log("Tipo inválido!");
      return;
    }

    garagem.adicionar(veiculo);
    console.log(`\n✅ Veículo cadastrado: ${veiculo.info()}`);
  } catch (erro) {
    console.log(`\n❌ Erro: ${erro.message}`);
  }
}

function listarVeiculos() {
  const lista = garagem.listar();
  console.log("\n----- Veículos na garagem -----");
  if (lista.length === 0) {
    console.log("Nenhum veículo cadastrado ainda.");
    return;
  }
  lista.forEach((v, i) => console.log(`${i + 1}. ${v.info()}`));
}

async function removerVeiculo() {
  const placa = await perguntar("\nDigite a placa do veículo a remover: ");
  const removido = garagem.remover(placa);
  console.log(
    removido
      ? `✅ Veículo com placa ${placa} removido.`
      : `❌ Nenhum veículo encontrado com a placa ${placa}.`
  );
}

async function loop() {
  mostrarMenu();
  const opcao = await perguntar("Escolha uma opção: ");

  switch (opcao) {
    case "1":
      await cadastrarVeiculo();
      break;
    case "2":
      listarVeiculos();
      break;
    case "3":
      await removerVeiculo();
      break;
    case "4":
      console.log("\nAté mais! 👋");
      rl.close();
      return;
    default:
      console.log("Opção inválida!");
  }

  loop();
}

loop();
