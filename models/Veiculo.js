// Classe base: todos os veículos da garagem herdam daqui.
// Isso é o mesmo conceito de "prototype chain" do arquivo original,
// só que usando a sintaxe de classes (açúcar sintático por cima do prototype).

class Veiculo {
  constructor({ placa, marca, modelo, ano }) {
    if (new.target === Veiculo) {
      throw new Error("Veiculo é uma classe abstrata, use Carro, Moto ou Caminhao.");
    }
    this.placa = placa;
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
    this.ligado = false;
  }

  ligar() {
    this.ligado = true;
    return `${this.modelo} ligado.`;
  }

  desligar() {
    this.ligado = false;
    return `${this.modelo} desligado.`;
  }

  // Método comum, cada subclasse pode sobrescrever e chamar super.info()
  info() {
    return `[${this.tipo}] Placa: ${this.placa} | ${this.marca} ${this.modelo} (${this.ano})`;
  }
}

module.exports = Veiculo;
