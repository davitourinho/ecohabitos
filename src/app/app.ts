import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topo">
      <h1>🌱 EcoHábitos</h1>
      <nav>
        <a routerLink="/" routerLinkActive="ativo" [routerLinkActiveOptions]="{ exact: true }">Meus hábitos</a>
        <a routerLink="/impacto" routerLinkActive="ativo">Meu impacto</a>
      </nav>
    </header>
    <main class="conteudo">
      <router-outlet />
    </main>
  `,
})
export class App {}