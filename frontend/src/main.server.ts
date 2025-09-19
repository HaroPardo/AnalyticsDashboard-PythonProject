import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';
// Intenta importar desde '@angular/ssr' si '@angular/platform-server' no funciona
import { BootstrapContext } from '@angular/ssr';

const bootstrap = (context: BootstrapContext) => 
  bootstrapApplication(AppComponent, config, context);

export default bootstrap;