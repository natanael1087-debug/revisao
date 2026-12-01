class Jogador {
    private _id: number;
    private _nome: string;
    private _vida: number;
    private _forcaAtaque: number;

    constructor(
        id: number,
        nome: string,
        vida: number,
        forcaAtaque: number
    ) {
        if (vida < 0 || vida > 100) {
            throw new Error("A vida deve estar entre 0 e 100.");
        }

        if (forcaAtaque <= 0) {
            throw new Error("A força de ataque deve ser positiva.");
        }

        this._id = id;
        this._nome = nome;
        this._vida = vida;
        this._forcaAtaque = forcaAtaque;
    }

    // Getters e setter

    public get id(): number {
        return this._id;
    }

    public get nome(): string {
        return this._nome;
    }

    public set nome(nome: string) {
        this._nome = nome;
    }

    public get vida(): number {
        return this._vida;
    }

    public get forcaAtaque(): number {
        return this._forcaAtaque;
    }

    // Ataque comum

    public atacar(adversario: Jogador): void {
        adversario.receberDano(this._forcaAtaque);
    }

    // Receber dano

    public receberDano(valor: number): void {
        if (valor <= 0) {
            return;
        }

        this._vida -= valor;

        if (this._vida < 0) {
            this._vida = 0;
        }
    }

    // Verificar se está vivo

    public estaVivo(): boolean {
        return this._vida > 0;
    }

    // Recuperar vida

    public recuperarVida(valor: number): void {
        if (valor <= 0) {
            return;
        }

        this._vida += valor;

        if (this._vida > 100) {
            this._vida = 100;
        }
    }
}


// ======================================
// CLASSE GUERREIRO
// ======================================

class Guerreiro extends Jogador {

    private _bonusAtaque: number;

    constructor(
        id: number,
        nome: string,
        vida: number,
        forcaAtaque: number,
        bonusAtaque: number
    ) {
        super(id, nome, vida, forcaAtaque);

        if (bonusAtaque < 0) {
            throw new Error("O bônus não pode ser negativo.");
        }

        this._bonusAtaque = bonusAtaque;
    }

    public get bonusAtaque(): number {
        return this._bonusAtaque;
    }

    public set bonusAtaque(valor: number) {
        if (valor >= 0) {
            this._bonusAtaque = valor;
        }
    }

    // Sobrescrita do ataque

    public override atacar(adversario: Jogador): void {

        super.atacar(adversario);

        adversario.receberDano(this._bonusAtaque);
    }
}


// ======================================
// CLASSE MAGO
// ======================================

class Mago extends Jogador {

    private _mana: number;

    constructor(
        id: number,
        nome: string,
        vida: number,
        forcaAtaque: number,
        mana: number
    ) {
        super(id, nome, vida, forcaAtaque);

        if (mana < 0 || mana > 100) {
            throw new Error("A mana deve estar entre 0 e 100.");
        }

        this._mana = mana;
    }

    public get mana(): number {
        return this._mana;
    }

    // Sobrescrita do ataque

    public override atacar(adversario: Jogador): void {

        if (this._mana >= 10) {

            // Primeiro ataque comum
            super.atacar(adversario);

            // Segundo ataque comum
            super.atacar(adversario);

            // Consome 10 pontos de mana
            this._mana -= 10;

        } else {

            // Sem mana suficiente, ataque normal
            super.atacar(adversario);
        }
    }

    // Recuperar mana

    public recuperarMana(valor: number): void {

        if (valor <= 0) {
            return;
        }

        this._mana += valor;

        if (this._mana > 100) {
            this._mana = 100;
        }
    }
}


// ======================================
// CLASSE JOGO
// ======================================

class Jogo {

    private _jogadores: Jogador[] = [];

    // Incluir jogador

    public incluir(jogador: Jogador): boolean {

        const existente = this.consultar(jogador.id);

        if (existente !== null) {
            return false;
        }

        this._jogadores.push(jogador);

        return true;
    }

    // Consultar jogador

    public consultar(id: number): Jogador | null {

        const jogador = this._jogadores.find(
            jogador => jogador.id === id
        );

        return jogador ?? null;
    }

    // Excluir jogador

    public excluir(id: number): boolean {

        const indice = this._jogadores.findIndex(
            jogador => jogador.id === id
        );

        if (indice === -1) {
            return false;
        }

        this._jogadores.splice(indice, 1);

        return true;
    }

    // Realizar batalha

    public batalhar(
        idAtacante: number,
        idAdversario: number
    ): void {

        if (idAtacante === idAdversario) {
            return;
        }

        const atacante = this.consultar(idAtacante);
        const adversario = this.consultar(idAdversario);

        if (atacante === null || adversario === null) {
            return;
        }

        if (!atacante.estaVivo() || !adversario.estaVivo()) {
            return;
        }

        // Polimorfismo
        atacante.atacar(adversario);
    }

    // Contar jogadores vivos

    public contarJogadoresVivos(): number {

        return this._jogadores.filter(
            jogador => jogador.estaVivo()
        ).length;
    }

    // Listar jogadores vivos

    public listarJogadoresVivos(): Jogador[] {

        return this._jogadores.filter(
            jogador => jogador.estaVivo()
        );
    }

    // Recuperar mana

    public recuperarMana(id: number, valor: number): void {

        const jogador = this.consultar(id);

        if (jogador instanceof Mago) {
            jogador.recuperarMana(valor);
        }
    }

    // Consultar jogador mais forte

    public consultarMaisForte(): Jogador | null {

    const vivos = this.listarJogadoresVivos();

    if (vivos.length === 0) {
        return null;
    }

    let maisForte = vivos[0];

    if (maisForte === undefined) {
        return null;
    }

    for (const jogador of vivos) {

        if (jogador.forcaAtaque > maisForte.forcaAtaque) {
            maisForte = jogador;
        }
    }

    return maisForte;
 }

    // Desafio adicional: duelo

    public duelar(id1: number, id2: number): Jogador | null {

        if (id1 === id2) {
            return null;
        }

        const jogador1 = this.consultar(id1);
        const jogador2 = this.consultar(id2);

        if (
            jogador1 === null ||
            jogador2 === null ||
            !jogador1.estaVivo() ||
            !jogador2.estaVivo()
        ) {
            return null;
        }

        while (jogador1.estaVivo() && jogador2.estaVivo()) {

            const vidaAntes = jogador2.vida;

            jogador1.atacar(jogador2);

            if (jogador2.vida === 0) {
                return jogador1;
            }

            if (jogador2.vida === vidaAntes) {
                return null;
            }

            const vidaAntesDoContraAtaque = jogador1.vida;

            jogador2.atacar(jogador1);

            if (jogador1.vida === 0) {
                return jogador2;
            }

            if (jogador1.vida === vidaAntesDoContraAtaque) {
                return null;
            }
        }

        return null;
    }
}


// ======================================
// TESTES DA APLICAÇÃO
// ======================================

const jogo = new Jogo();

// Cadastro dos jogadores

const arthur = new Jogador(1, "Arthur", 100, 15);

const thor = new Guerreiro(2, "Thor", 100, 20, 10);

const merlin = new Mago(3, "Merlin", 100, 15, 20);

// Inclusão

console.log("CADASTRO DOS JOGADORES");

console.log(jogo.incluir(arthur));
console.log(jogo.incluir(thor));
console.log(jogo.incluir(merlin));

console.log("--------------------------------");

// Arthur ataca Thor

jogo.batalhar(1, 2);

console.log("Arthur ataca Thor:");
console.log("Vida do Thor:", thor.vida);

// Thor ataca Merlin

jogo.batalhar(2, 3);

console.log("Thor ataca Merlin:");
console.log("Vida do Merlin:", merlin.vida);

// Merlin ataca Arthur

jogo.batalhar(3, 1);

console.log("Merlin ataca Arthur:");
console.log("Vida do Arthur:", arthur.vida);

// Merlin ataca Arthur novamente

jogo.batalhar(3, 1);

console.log("Merlin ataca novamente:");
console.log("Vida do Arthur:", arthur.vida);

// Merlin ataca pela terceira vez

jogo.batalhar(3, 1);

console.log("Merlin ataca pela terceira vez:");
console.log("Vida do Arthur:", arthur.vida);
console.log("Mana do Merlin:", merlin.mana);

// Thor ataca Arthur

jogo.batalhar(2, 1);

console.log("Thor ataca Arthur:");
console.log("Vida do Arthur:", arthur.vida);

// Arthur tenta atacar Thor

jogo.batalhar(1, 2);

console.log("Arthur tenta atacar Thor:");
console.log("Vida do Thor:", thor.vida);

// Contar jogadores vivos

console.log("--------------------------------");

console.log(
    "Jogadores vivos:",
    jogo.contarJogadoresVivos()
);

// Listar jogadores vivos

console.log("Lista de jogadores vivos:");

for (const jogador of jogo.listarJogadoresVivos()) {
    console.log(jogador.nome);
}

// Recuperar mana

jogo.recuperarMana(3, 30);

console.log("Mana do Merlin após recuperação:", merlin.mana);

// Consultar mais forte

const maisForte = jogo.consultarMaisForte();

console.log(
    "Jogador mais forte:",
    maisForte?.nome ?? "Nenhum"
);

// Tentar incluir ID repetido

const novoJogador = new Jogador(2, "Novo Jogador", 100, 10);

console.log(
    "Incluir jogador com ID repetido:",
    jogo.incluir(novoJogador)
);

// Tentar recuperar mana de Thor

jogo.recuperarMana(2, 50);

console.log("Mana de Thor: operação não realizada.");