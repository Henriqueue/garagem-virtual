const Veiculo = require("./Veiculo");

class Caminhao extends Veiculo {
  constructor(dados) {
    super(dados);
    this.tipo = "Caminhao";
    this.capacidadeCargaTon = dados.capacidadeCargaTon || 5;
  }

  info() {
    return `${super.info()} | Capacidade: ${this.capacidadeCargaTon}t`;
  }
}

module.exports = Caminhao;
