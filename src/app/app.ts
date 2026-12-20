import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Checklist } from './components/checklist/checklist';

@Component({
  imports: [ Checklist],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('daytwo');
}
