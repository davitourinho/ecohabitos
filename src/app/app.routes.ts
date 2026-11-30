import { Routes } from '@angular/router';
import { Home } from './home';
import { Impacto } from './impacto';

// cada rota liga um endereço a uma tela
export const routes: Routes = [
  // endereço vazio abre a tela principal com a lista de hábitos
  { path: '', component: Home },
  // /impacto abre a segunda tela, com o total de CO2, a meta e a dica do dia
  { path: 'impacto', component: Impacto },
  // qualquer endereço que não existe volta pra tela principal
  { path: '**', redirectTo: '' },
];