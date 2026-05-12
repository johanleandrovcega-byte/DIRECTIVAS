import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  tecnologias: string[] = [];

  estado: string = 'pendiente';

  datos: string[] = [
    'Angular',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Express'
  ];

  constructor(private cd: ChangeDetectorRef){}

  manejarBoton(): void {

    
    if (this.tecnologias.length > 0) {

      this.tecnologias = [];
      this.estado = 'pendiente';

      this.cd.detectChanges();

    }

    
    else {

      this.estado = 'cargando';

      this.cd.detectChanges();

      setTimeout(() => {

        this.tecnologias = [...this.datos];

        this.estado = 'exito';

        
        this.cd.detectChanges();

      }, 2000);

    }

  }

}