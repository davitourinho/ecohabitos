import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HabitosService } from './habitos.service';
import { CATEGORIAS } from './habito.model';
import { HabitoItem } from './habito-item';

// tela principal: formulário pra adicionar e a lista de hábitos
@Component({
  selector: 'app-home',
  imports: [FormsModule, HabitoItem],
  template: `
    <section class="card">
      <h2>Registrar um hábito sustentável</h2>
      <div class="form">
        <!-- [(ngModel)] liga o campo à variável da classe, nos dois sentidos -->
        <input [(ngModel)]="nome" placeholder="Ex.: Fui de bicicleta para a faculdade" />
        <select [(ngModel)]="categoria">
          <!-- o @for cria uma opção do select para cada categoria -->
          @for (c of categorias; track c.nome) {
            <option [value]="c.nome">{{ c.nome }} ({{ c.unidade }})</option>
          }
        </select>
        <input type="number" min="1" [(ngModel)]="quantidade" />
        <button class="principal" (click)="adicionar()">Adicionar</button>
      </div>
      @if (erro) {
        <p class="erro">{{ erro }}</p>
      }
    </section>

    <section class="card">
      <h2>
        Meus hábitos
        <span class="selo">{{ servico.concluidos() }} de {{ servico.habitos().length }} concluídos</span>
      </h2>
      <ul class="lista">
        <!-- o @for cria um app-habito-item para cada hábito da lista -->
        @for (h of servico.habitos(); track h.id) {
          <!-- [habito] manda o dado pro filho (input) e (alternar)/(remover) recebem o aviso dele (output) -->
          <app-habito-item
            [habito]="h"
            (alternar)="servico.alternar($event)"
            (remover)="servico.remover($event)"
          />
        } @empty {
          <p class="vazio">Nenhum hábito registrado ainda. Comece adicionando o primeiro acima.</p>
        }
      </ul>
    </section>
  `,
})
export class Home {
  // inject pega o service que guarda a lista
  servico = inject(HabitosService);
  categorias = CATEGORIAS;

  // variáveis ligadas aos campos do formulário
  nome = '';
  categoria = CATEGORIAS[0].nome;
  quantidade = 1;
  erro = '';

  // valida o formulário (nome e quantidade) e, se estiver certo,
  // pede pro service adicionar e limpa os campos
  adicionar(): void {
    if (!this.nome.trim()) {
      this.erro = 'Escreva o nome do hábito.';
      return;
    }
    if (!this.quantidade || this.quantidade <= 0) {
      this.erro = 'A quantidade precisa ser maior que zero.';
      return;
    }
    this.erro = '';
    this.servico.adicionar(this.nome, this.categoria, this.quantidade);
    this.nome = '';
    this.quantidade = 1;
  }
}