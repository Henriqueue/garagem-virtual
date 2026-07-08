# Garagem Virtual

Projeto simples em **JavaScript puro (Node.js)**, feito a partir de um material de
estudo sobre herança prototípica do início da minha vida de estudante da área de TI. A ideia foi pegar aquele conceito (protótipos,`extends`, `super`) e aplicar em algo prático: cadastrar e listar veículos numa garagem, direto pelo terminal.

Não sei porquê você teria interesse em ler, mas se quiser, o arquivo original é o "1a-arquivos-aula-prototipos-na-pratica", só o mantive na pasta desse projeto porquê tenho apego, foi meu primeiro material.

## Como rodar

```bash
node index.js
```

Não precisa instalar nenhuma dependência (nenhum `npm install` necessário).

## Estrutura

```
garagem-virtual/
├── index.js           # Menu interativo (readline)
├── Garagem.js         # Classe que gerencia a lista de veículos + persistência
├── models/
├── 1a-arquivos-aula-prototipos-na-pratica.js         # Classe original, nao possui função nesse projeto, a não ser a memória do meu tempo de estudante.
│   ├── Veiculo.js      # Classe base (abstrata)
│   ├── Carro.js        # extends Veiculo
│   ├── Moto.js         # extends Veiculo
│   └── Caminhao.js     # extends Veiculo
└── data/
    └── veiculos.json   # Criado automaticamente ao salvar o primeiro veículo
```

## Conceitos praticados

- **Herança com `class`/`extends`/`super`**: `Carro`, `Moto` e `Caminhao` herdam
  de `Veiculo`, reaproveitando `ligar()`, `desligar()` e a base do `info()`.
- **Prototype chain por baixo dos panos**: mesmo usando `class`, o motor do JS
  continua resolvendo tudo via `__proto__` — se você rodar
  `carro.__proto__ === Carro.prototype` no console, o resultado é `true`.
- **Persistência simples**: os dados são salvos em `data/veiculos.json`, e ao
  reabrir o programa os objetos são "reidratados" de volta nas classes certas
  (função `reidratar` em `Garagem.js`).

## Funcionalidades

1. Cadastrar veículo (Carro, Moto ou Caminhão)
2. Listar veículos cadastrados
3. Remover veículo por placa
4. Sair

## Próximos passos (ideias para evoluir que posso pensar em implementar quando tiver vontade)

- Editar um veículo existente
- Buscar por marca/modelo
- Adicionar testes automatizados
- Migrar para TypeScript
