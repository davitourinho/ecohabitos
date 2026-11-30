import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// aqui o Angular começa: ele abre o componente principal (App) com as configurações do appConfig
bootstrapApplication(App, appConfig).catch((erro) => console.error(erro));