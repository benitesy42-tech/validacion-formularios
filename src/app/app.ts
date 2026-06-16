import { Component } from '@angular/core';
import { RegistroReactiveComponent } from './registro-reactive/registro-reactive';
import { RegistroTemplateComponent } from './registro-template/registro-template';

@Component({
  selector: 'app-root',
  imports: [RegistroReactiveComponent, RegistroTemplateComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'validacion-formularios';
}
