import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HabitosService } from './habitos.service';
import { CATEGORIAS } from './habito.model';
import { HabitoItem } from './habito-item';

@Component({
  selector: 'app-home',
  imports: [FormsModule, HabitoItem],
  template: `
    <section class="card">
      <h2>Registrar um hábito sustentável</h2>
      <div class="form">
        <input [(ngModel)]="nome" placeholder="Ex.: Fui de bicicleta para a faculdade" />
        <select [(ngModel)]="categoria">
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
        @for (h of servico.habitos(); track h.id) {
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
  servico = inject(HabitosService);
  categorias = CATEGORIAS;

  nome = '';
  categoria = CATEGORIAS[0].nome;
  quantidade = 1;
  erro = '';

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