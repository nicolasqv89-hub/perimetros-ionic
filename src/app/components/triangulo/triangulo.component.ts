import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { TrianguloEscaleno } from '../../models/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
  templateUrl: './triangulo.component.html'
})
export class TrianguloComponent {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;
  resultado: string | null = null;

  calcular() {
    if (!this.ladoA || !this.ladoB || !this.ladoC) {
      this.resultado = 'Ingrese los tres lados';
      return;
    }

    const t = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC);
    this.resultado = 'Perímetro: ' + t.calcularPerimetro();
  }
}
