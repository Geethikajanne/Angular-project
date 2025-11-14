
import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './form.html',
  styleUrls: ['./form.css']
})
export class FormComponent {
  name = '';
  email = '';

  @Output() saveUser = new EventEmitter<{ name: string; email: string }>();
  @Output() displayUser = new EventEmitter<{ name: string; email: string }>();

  onSave(form: any) {
    if (form.valid) {
      this.saveUser.emit({ name: this.name, email: this.email });
      this.name = '';
      this.email = '';
      form.resetForm();
    }
  }

  onTyping() {
    this.displayUser.emit({ name: this.name, email: this.email });
  }
}
