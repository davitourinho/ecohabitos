import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

// componente principal: o menu fica sempre aparecendo e o conteúdo muda conforme a rota
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topo">
      <h1>🌱 EcoHábitos</h1>
      <nav>
        <!-- routerLink troca de tela sem recarregar a página -->
        <a routerLink="/" routerLinkActive="ativo" [routerLinkActiveOptions]="{ exact: true }">Meus hábitos</a>
        <a routerLink="/impacto" routerLinkActive="ativo">Meu impacto</a>
      </nav>
    </header>
    <main class="conteudo">
      <!-- é aqui que a tela da rota aparece -->
      <router-outlet />
    </main>
  `,
})
export class App {}