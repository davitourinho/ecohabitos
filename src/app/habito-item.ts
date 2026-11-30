import { Component, computed, input, output } from '@angular/core';
import { Habito, categoriaDe, impactoDe } from './habito.model';

// componente próprio da dupla: mostra um hábito da lista
@Component({
  selector: 'app-habito-item',
  template: `
    <li class="item" [class.feito]="habito().concluido">
      <div class="info">
        <strong>{{ habito().nome }}</strong>
        <small>
          {{ habito().categoria }} · {{ habito().quantidade }} {{ unidade() }} · {{ dataTexto() }}
        </small>
        <small class="impacto">≈ {{ impacto().toFixed(2) }} kg de CO₂ evitados</small>
      </div>
      <div class="acoes">
        <button (click)="alternar.emit(habito().id)">
          {{ habito().concluido ? 'Reabrir' : 'Concluir' }}
        </button>
        <button class="perigo" (click)="remover.emit(habito().id)">Remover</button>
      </div>
    </li>
  `,
})
export class HabitoItem {
  // o componente pai (home) manda o hábito pra cá pelo input
  // e aqui só mostramos os dados, sem mexer na lista
  habito = input.required<Habito>();

  // quando clica em concluir ou remover, o filho não mexe na lista,
  // só avisa o pai pelo output mandando o id do hábito
  alternar = output<number>();
  remover = output<number>();

  // valores calculados a partir do hábito recebido
  unidade = computed(() => categoriaDe(this.habito().categoria).unidade);
  impacto = computed(() => impactoDe(this.habito()));
  dataTexto = computed(() => new Date(this.habito().data).toLocaleDateString('pt-BR'));
}