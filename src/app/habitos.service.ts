import { Injectable, computed, signal } from '@angular/core';
import { Habito, impactoDe } from './habito.model';

// essas são as chaves que usamos pra guardar as coisas no localStorage do navegador
const CHAVE_HABITOS = 'ecohabitos:habitos';
const CHAVE_META = 'ecohabitos:meta';

// o service é o único lugar que mexe na lista, e as telas só pedem pra ele
@Injectable({ providedIn: 'root' })
export class HabitosService {
  // quando o service é criado (o app abrindo), já chamamos carregarHabitos
  // pra começar com o que ficou salvo da última vez
  habitos = signal<Habito[]>(this.carregarHabitos());
  metaSemanal = signal<number>(this.carregarMeta());

  // conta quantos hábitos já foram marcados como concluídos
  concluidos = computed(() => this.habitos().filter((h) => h.concluido).length);

  // soma o CO2 evitado só dos hábitos concluídos
  impactoTotal = computed(() =>
    this.habitos()
      .filter((h) => h.concluido)
      .reduce((soma, h) => soma + impactoDe(h), 0)
  );

  // mesma conta, mas só com os hábitos concluídos dos últimos 7 dias (usado na meta semanal)
  impactoSemana = computed(() => {
    const limite = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return this.habitos()
      .filter((h) => h.concluido && new Date(h.data).getTime() >= limite)
      .reduce((soma, h) => soma + impactoDe(h), 0);
  });

  // cria um hábito novo, coloca no começo da lista e salva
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

  // troca o hábito entre concluído e não concluído e salva
  alternar(id: number): void {
    this.habitos.update((lista) =>
      lista.map((h) => (h.id === id ? { ...h, concluido: !h.concluido } : h))
    );
    this.salvarHabitos();
  }

  // tira o hábito da lista pelo id e salva
  remover(id: number): void {
    this.habitos.update((lista) => lista.filter((h) => h.id !== id));
    this.salvarHabitos();
  }

  // muda a meta semanal e guarda direto no localStorage
  definirMeta(valor: number): void {
    this.metaSemanal.set(valor > 0 ? valor : 1);
    localStorage.setItem(CHAVE_META, String(this.metaSemanal()));
  }

  // SALVAR: o localStorage só guarda texto, então primeiro transformamos a lista
  // em texto com JSON.stringify e depois guardamos com setItem usando a nossa chave.
  // Chamamos isso toda vez que a lista muda (adicionar, concluir ou remover),
  // por isso nada se perde quando a página é recarregada
  private salvarHabitos(): void {
    localStorage.setItem(CHAVE_HABITOS, JSON.stringify(this.habitos()));
  }

  // CARREGAR: roda quando o app abre. Lemos o texto que foi guardado com getItem
  // e voltamos pra lista com JSON.parse. Se não tiver nada salvo (primeira vez)
  // ou se o texto estiver quebrado, o try/catch devolve uma lista vazia
  // pra o app não dar erro
  private carregarHabitos(): Habito[] {
    try {
      const texto = localStorage.getItem(CHAVE_HABITOS);
      return texto ? (JSON.parse(texto) as Habito[]) : [];
    } catch {
      return [];
    }
  }

  // carrega a meta salva, e se não tiver nenhuma usa 5 kg como padrão
  private carregarMeta(): number {
    const texto = localStorage.getItem(CHAVE_META);
    const valor = texto ? Number(texto) : 5;
    return valor > 0 ? valor : 5;
  }
}