export interface Habito {
  id: number;
  nome: string;
  categoria: string;
  quantidade: number;
  concluido: boolean;
  data: string;
}

export interface Categoria {
  nome: string;
  unidade: string;
  fator: number;
}

export const CATEGORIAS: Categoria[] = [
  { nome: 'Reciclagem', unidade: 'kg reciclados', fator: 0.9 },
  { nome: 'Carona solidária', unidade: 'km compartilhados', fator: 0.12 },
  { nome: 'Bicicleta ou a pé', unidade: 'km percorridos', fator: 0.12 },
  { nome: 'Compostagem', unidade: 'kg de orgânicos', fator: 0.5 },
  { nome: 'Banho curto', unidade: 'minutos a menos', fator: 0.05 },
  { nome: 'Luz apagada', unidade: 'horas', fator: 0.08 },
];

export function categoriaDe(nome: string): Categoria {
  return CATEGORIAS.find((c) => c.nome === nome) ?? CATEGORIAS[0];
}

export function impactoDe(habito: Habito): number {
  return habito.quantidade * categoriaDe(habito.categoria).fator;
}