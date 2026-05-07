class Parquimetro {
  constructor() {
    this.valorMinimo = 1.00;
    this.tabelaPrecos = [
      { valor: 1.00, tempo: 30 },
      { valor: 1.75, tempo: 60 },
      { valor: 3.00, tempo: 120 }
    ];
    this.tempoMaximo = 120; // minutos
  }

  calcularTempo(valorInserido) {
    const valor = parseFloat(valorInserido);

    if (isNaN(valor) || valor < this.valorMinimo) {
      return {
        valido: false,
        mensagem: "Valor insuficiente. Valor mínimo R$ 1,00."
      };
    }

    let tempo = 0;
    let valorUtilizado = 0;

    // Percorre a tabela do maior para o menor valor
    for (let i = this.tabelaPrecos.length - 1; i >= 0; i--) {
      if (valor >= this.tabelaPrecos[i].valor) {
        tempo = this.tabelaPrecos[i].tempo;
        valorUtilizado = this.tabelaPrecos[i].valor;
        break;
      }
    }

    const troco = valor - valorUtilizado;

    return {
      valido: true,
      tempo: tempo,
      troco: troco,
      valorUtilizado: valorUtilizado
    };
  }

  formatarTempo(minutos) {
    const horas = Math.floor(minutos / 60);
    const mins = minutos % 60;

    if (horas > 0 && mins > 0) return `${horas}h ${mins}min`;
    if (horas > 0) return `${horas}h`;
    return `${mins}min`;
  }

  formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }
}

class InterfaceParquimetro {
  constructor() {
    this.parquimetro = new Parquimetro();
    this.inputValor = document.getElementById('valorInserido');
    this.btnCalcular = document.getElementById('btnCalcular');
    this.divResultado = document.getElementById('resultado');

    this.inicializarEventos();
  }

  inicializarEventos() {
    this.btnCalcular.addEventListener('click', () => this.processarCalculo());
    this.inputValor.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.processarCalculo();
    });
  }

  processarCalculo() {
    const valor = this.inputValor.value;
    const resultado = this.parquimetro.calcularTempo(valor);

    this.exibirResultado(resultado);
  }

  exibirResultado(resultado) {
    this.divResultado.className = 'resultado';

    if (!resultado.valido) {
      this.divResultado.classList.add('erro');
      this.divResultado.innerHTML = `<p><strong>${resultado.mensagem}</strong></p>`;
      return;
    }

    this.divResultado.classList.add('sucesso');

    let html = `
      <p><strong>Tempo de permanência:</strong> ${this.parquimetro.formatarTempo(resultado.tempo)}</p>
      <p><strong>Valor utilizado:</strong> ${this.parquimetro.formatarMoeda(resultado.valorUtilizado)}</p>
    `;

    if (resultado.troco > 0) {
      html += `<p><strong>Troco:</strong> ${this.parquimetro.formatarMoeda(resultado.troco)}</p>`;
    }

    this.divResultado.innerHTML = html;
  }
}

// Inicializa a aplicação quando o DOM carregar
document.addEventListener('DOMContentLoaded', () => {
  new InterfaceParquimetro();
});