import { KeyValuePipe } from '@angular/common';
import { Component, signal, computed, effect} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [KeyValuePipe, FormsModule],
  selector: 'app-checklist',
  styleUrl: './checklist.css',
  templateUrl: './checklist.html',
})



export class Checklist {
constructor() {
  effect(() => {
    console.log('Tasks:', this.checklistItems());
  });
}


  checklistItems = signal<Record<string, boolean>>({
    "did you inspect the teller area?": false,
    "did you check the cash drawer?": false,
    "did you inspect for any sensitive information?": false
  });


onClick(key: string) {
  this.checklistItems.update(items => ({ ...items, [key]: true }));
}
}
