class Personagem {
  constructor(nome, vida, ataque) {
    this.nome = nome;
    this.vida = vida;
    this.ataque = ataque;
  }

  atacar(alvo) {
    log(`${this.nome} ataca ${alvo.nome} causando ${this.ataque} de dano.`);
    alvo.receberDano(this.ataque);
  }

  receberDano(dano) {
    this.vida -= dano;
    log(`${this.nome} recebeu ${dano} de dano. Vida restante: ${this.vida}`);
  }
}

class Inimigo extends Personagem {
  constructor(nome, vida, ataque) {
    super(nome, vida, ataque);
  }
}

class Item {
  constructor(nome, efeito) {
    this.nome = nome;
    this.efeito = efeito;
  }

  usar(personagem) {
    log(`${personagem.nome} usou ${this.nome} e recuperou ${this.efeito} de vida.`);
    personagem.vida += this.efeito;
  }
}

function iniciarJogo() {
  const heroi = new Personagem("Herói", 100, 20);
  const inimigo = new Inimigo("Goblin", 60, 10);
  const pocao = new Item("Poção de Vida", 30);

  heroi.atacar(inimigo);
  inimigo.atacar(heroi);
  pocao.usar(heroi);
  heroi.atacar(inimigo);
}

function log(mensagem) {
  const logDiv = document.getElementById("log");
  logDiv.innerHTML += `<p>${mensagem}</p>`;
}
