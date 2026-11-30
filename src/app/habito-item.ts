import { Component, computed, input, output } from '@angular/core';
import { Habito, categoriaDe, impactoDe } from './habito.model';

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
  habito = input.required<Habito>();
  alternar = output<number>();
  remover = output<number>();

  unidade = computed(() => categoriaDe(this.habito().categoria).unidade);
  impacto = computed(() => impactoDe(this.habito()));
  dataTexto = computed(() => new Date(this.habito().data).toLocaleDateString('pt-BR'));
}