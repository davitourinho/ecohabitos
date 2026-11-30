import { Injectable, computed, signal } from '@angular/core';
import { Habito, impactoDe } from './habito.model';

const CHAVE_HABITOS = 'ecohabitos:habitos';
const CHAVE_META = 'ecohabitos:meta';

@Injectable({ providedIn: 'root' })
export class HabitosService {
  habitos = signal<Habito[]>(this.carregarHabitos());
  metaSemanal = signal<number>(this.carregarMeta());

  concluidos = computed(() => this.habitos().filter((h) => h.concluido).length);

  impactoTotal = computed(() =>
    this.habitos()
      .filter((h) => h.concluido)
      .reduce((soma, h) => soma + impactoDe(h), 0)
  );

  impactoSemana = computed(() => {
    const limite = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return this.habitos()
      .filter((h) => h.concluido && new Date(h.data).getTime() >= limite)
      .reduce((soma, h) => soma + impactoDe(h), 0);
  });

  adicionar(nome: string, categoria: string, quantidade: number): void {
    const novo: Habito = {
      id: Date.now(),
      nome: nome.trim(),
      categoria,
      quantidade,
      concluido: false,
      data: new Date().toISOString(),
    };
    this.habitos.update((lista) => [novo, ...lista]);
    this.salvarHabitos();
  }

  alternar(id: number): void {
    this.habitos.update((lista) =>
      lista.map((h) => (h.id === id ? { ...h, concluido: !h.concluido } : h))
    );
    this.salvarHabitos();
  }

  remover(id: number): void {
    this.habitos.update((lista) => lista.filter((h) => h.id !== id));
    this.salvarHabitos();
  }

  definirMeta(valor: number): void {
    this.metaSemanal.set(valor > 0 ? valor : 1);
    localStorage.setItem(CHAVE_META, String(this.metaSemanal()));
  }

  private salvarHabitos(): void {
    localStorage.setItem(CHAVE_HABITOS, JSON.stringify(this.habitos()));
  }

  private carregarHabitos(): Habito[] {
    try {
      const texto = localStorage.getItem(CHAVE_HABITOS);
      return texto ? (JSON.parse(texto) as Habito[]) : [];
    } catch {
      return [];
    }
  }

  private carregarMeta(): number {
    const texto = localStorage.getItem(CHAVE_META);
    const valor = texto ? Number(texto) : 5;
    return valor > 0 ? valor : 5;
  }
}