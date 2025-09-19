import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: false  // ← Asegúrate de que NO sea standalone
})
export class AppComponent {
  title = 'frontend';
}
