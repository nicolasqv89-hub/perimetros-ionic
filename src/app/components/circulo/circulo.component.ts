import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { Circulo } from '../../models/circulo';

@Component({
  selector: 'app-circulo',
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
  templateUrl: './circulo.component.html'
})
export class CirculoComponent {
  radio: number | null = null;
  resultado: string | null = null;

  calcular() {
    if (this.radio === null || this.radio <= 0) {
      this.resultado = 'Ingrese un radio válido';
      return;
    }

    const c = new Circulo(this.radio);
    this.resultado = 'Perímetro: ' + c.calcularPerimetro().toFixed(2);
  }
}
