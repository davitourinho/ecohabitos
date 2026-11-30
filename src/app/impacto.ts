import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HabitosService } from './habitos.service';

// lista de dicas que alternam de acordo com o dia
const DICAS = [
  'Feche a torneira enquanto escova os dentes: dá para economizar mais de 10 litros por vez.',
  'Leve uma garrafa reutilizável e evite copos descartáveis.',
  'Separe o lixo seco do orgânico: reciclar começa em casa.',
  'Desligue aparelhos da tomada quando não estiver usando.',
  'Combine caronas com colegas da faculdade e divida o trajeto.',
  'Prefira produtos locais e de época, que viajam menos até você.',
  'Use os dois lados da folha antes de reciclar o papel.',
  'Banhos de 5 minutos gastam bem menos água e energia.',
];

// segunda tela (rota /impacto): diferencial criativo do app
@Component({
  selector: 'app-impacto',
  imports: [FormsModule],
  template: `
    <section class="card destaque">
      <h2>Seu impacto total</h2>
      <p class="numero">{{ servico.impactoTotal().toFixed(2) }} kg de CO₂ evitados</p>
      <p>
        Isso equivale, de forma aproximada, ao que {{ arvores().toFixed(2) }} árvore(s)
        absorvem em um ano.
      </p>
    </section>

    <section class="card">
      <h2>Meta semanal</h2>
      <label class="campo">
        Quanto de CO₂ você quer evitar nesta semana (kg)?
        <!-- ao digitar, o service atualiza e guarda a meta nova -->
        <input
          type="number"
          min="1"
          [ngModel]="servico.metaSemanal()"
          (ngModelChange)="servico.definirMeta($event)"
        />
      </label>
      <!-- a largura da barra acompanha a porcentagem da meta -->
      <div class="barra">
        <div class="preenchimento" [style.width.%]="percentual()"></div>
      </div>
      <p>
        {{ servico.impactoSemana().toFixed(2) }} de {{ servico.metaSemanal() }} kg
        ({{ percentual().toFixed(0) }}%)
      </p>
      @if (percentual() >= 100) {
        <p class="parabens">Meta batida! Parabéns pela semana sustentável.</p>
      }
    </section>

    <section class="card">
      <h2>Dica do dia</h2>
      <p class="dica">{{ dica }}</p>
    </section>
  `,
})
export class Impacto {
  servico = inject(HabitosService);

  // conta quantos dias se passaram e usa o resto da divisão pra escolher a dica,
  // assim ela muda todo dia
  dica = DICAS[Math.floor(Date.now() / 86400000) % DICAS.length];

  // uma árvore absorve cerca de 21 kg de CO2 por ano (valor aproximado)
  arvores = computed(() => this.servico.impactoTotal() / 21);

  // porcentagem da meta já atingida, limitada em 100
  percentual = computed(() =>
    Math.min(100, (this.servico.impactoSemana() / this.servico.metaSemanal()) * 100)
  );
}