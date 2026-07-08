const fs = require("fs");
const path = require("path");

const Carro = require("./models/Carro");
const Moto = require("./models/Moto");
const Caminhao = require("./models/Caminhao");

const CAMINHO_DADOS = path.join(__dirname, "data", "veiculos.json");

// Reconstrói a instância certa (Carro/Moto/Caminhao) a partir do JSON salvo,
// já que fs.readFileSync devolve objetos "planos", sem a classe original.
function reidratar(obj) {
  switch (obj.tipo) {
    case "Carro":
      return new Carro(obj);
    case "Moto":
      return new Moto(obj);
    case "Caminhao":
      return new Caminhao(obj);
    default:
      throw new Error(`Tipo de veículo desconhecido: ${obj.tipo}`);
  }
}

class Garagem {
  constructor() {
    this.veiculos = [];
    this._carregar();
  }

  _carregar() {
    if (fs.existsSync(CAMINHO_DADOS)) {
      const bruto = fs.readFileSync(CAMINHO_DADOS, "utf-8");
      const lista = bruto.trim() ? JSON.parse(bruto) : [];
      this.veiculos = lista.map(reidratar);
    }
  }

  _salvar() {
    fs.writeFileSync(CAMINHO_DADOS, JSON.stringify(this.veiculos, null, 2));
  }

  adicionar(veiculo) {
    const existe = this.veiculos.some((v) => v.placa === veiculo.placa);
    if (existe) {
      throw new Error(`Já existe um veículo cadastrado com a placa ${veiculo.placa}.`);
    }
    this.veiculos.push(veiculo);
    this._salvar();
  }

  listar() {
    return this.veiculos;
  }

  buscarPorPlaca(placa) {
    return this.veiculos.find((v) => v.placa.toUpperCase() === placa.toUpperCase());
  }

  remover(placa) {
    const tamanhoAntes = this.veiculos.length;
    this.veiculos = this.veiculos.filter(
      (v) => v.placa.toUpperCase() !== placa.toUpperCase()
    );
    const removido = this.veiculos.length < tamanhoAntes;
    if (removido) this._salvar();
    return removido;
  }
}

module.exports = Garagem;
