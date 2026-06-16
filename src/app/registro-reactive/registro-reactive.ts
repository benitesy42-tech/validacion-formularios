import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, 
ValidationErrors, Validators } from '@angular/forms';

@Component({
  selector: 'app-registro-reactive',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registro-reactive.html',
  styleUrl: './registro-reactive.css'
})
export class RegistroReactiveComponent {
  form: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(5)]],
      correo: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8), 
        this.passwordStrengthValidator.bind(this)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator.bind(this) });
  }

  passwordStrengthValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value || '';
    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(value);

    const valid = hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;
    return valid ? null : { weakPassword: true };
  }

  passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordsMismatch: true };
  }

  onSubmit() {
    this.submitted = true;
    if (this.form.valid) {
      console.log('📋 Datos Enviados (Reactive):', this.form.value);
      this.form.reset();
      this.submitted = false;
    }
  }

  verEstadoControles() {
    console.log('📋 Estado completo del formulario:', this.form);
    console.log('Errors en el grupo:', this.form.errors);
   
    for (const controlName in this.form.controls) {
      const control = this.form.get(controlName);
      console.log(`🔹 Control: ${controlName}`);
      console.log(`   - touched: ${control?.touched}`);
      console.log(`   - dirty: ${control?.dirty}`);
      console.log(`   - valid: ${control?.valid}`);
      console.log(`   - value: ${control?.value}`);
      console.log(`   - errors:`, control?.errors);
    }
  }
}
