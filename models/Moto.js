const Veiculo = require("./Veiculo");

class Moto extends Veiculo {
  constructor(dados) {
    super(dados);
    this.tipo = "Moto";
    this.cilindrada = dados.cilindrada || 150;
  }

  info() {
    return `${super.info()} | Cilindrada: ${this.cilindrada}cc`;
  }
}

module.exports = Moto;
