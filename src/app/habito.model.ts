// como é um hábito dentro do app
export interface Habito {
  id: number;
  nome: string;
  categoria: string;
  quantidade: number;
  concluido: boolean;
  data: string;
}

// cada categoria tem uma unidade e um fator que usamos pra calcular o CO2 evitado
export interface Categoria {
  nome: string;
  unidade: string;
  fator: number;
}

// fator = kg de CO2 evitados por unidade (são valores aproximados, estimados por nós)
export const CATEGORIAS: Categoria[] = [
  { nome: 'Reciclagem', unidade: 'kg reciclados', fator: 0.9 },
  { nome: 'Carona solidária', unidade: 'km compartilhados', fator: 0.12 },
  { nome: 'Bicicleta ou a pé', unidade: 'km percorridos', fator: 0.12 },
  { nome: 'Compostagem', unidade: 'kg de orgânicos', fator: 0.5 },
  { nome: 'Banho curto', unidade: 'minutos a menos', fator: 0.05 },
  { nome: 'Luz apagada', unidade: 'horas', fator: 0.08 },
];

// procura a categoria pelo nome e, se não achar, usa a primeira da lista
export function categoriaDe(nome: string): Categoria {
  return CATEGORIAS.find((c) => c.nome === nome) ?? CATEGORIAS[0];
}

// cálculo do diferencial: quantidade do hábito vezes o fator da categoria
export function impactoDe(habito: Habito): number {
  return habito.quantidade * categoriaDe(habito.categoria).fator;
}