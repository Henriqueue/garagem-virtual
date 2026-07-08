const Veiculo = require("./Veiculo");

class Carro extends Veiculo {
  constructor(dados) {
    super(dados);
    this.tipo = "Carro";
    this.numPortas = dados.numPortas || 4;
  }

  info() {
    return `${super.info()} | Portas: ${this.numPortas}`;
  }
}

module.exports = Carro;
