import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-registro-template',
  imports: [FormsModule, CommonModule],
  templateUrl: './registro-template.html',
  styleUrl: './registro-template.css'
})
export class RegistroTemplateComponent {
  user = {
    nombre: '',
    correo: '',
    password: '',
    confirmPassword: ''
  };

  submitted = false;

  onSubmit(form: NgForm) {
    this.submitted = true;
    if (form.valid && this.isStrongPassword(this.user.password) && 
        this.user.password === this.user.confirmPassword) {
      console.log('📋 Formulario Enviado (Template Driven):', this.user);
      form.resetForm();
      this.submitted = false;
    }
  }

  isStrongPassword(password: string): boolean {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;
  }

  verEstadoControles(form: NgForm) {
    console.log('📋 Estado completo del formulario:', form);
   
    for (const controlName in form.controls) {
      const control = form.controls[controlName];
      console.log(`🔹 Control: ${controlName}`);
      console.log(`   - touched: ${control.touched}`);
      console.log(`   - dirty: ${control.dirty}`);
      console.log(`   - valid: ${control.valid}`);
      console.log(`   - value: ${control.value}`);
      console.log(`   - errors:`, control.errors);
    }
  }
}
