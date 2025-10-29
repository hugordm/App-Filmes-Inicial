import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButton],
})
export class HomePage {
  // controla se a prévia aparece ou não
  mostrarPreview: boolean = false;

  // filmes fixos da prévia
  filmesPreview = [
    { titulo: 'Matrix', imagem: 'https://i.ytimg.com/vi/JEaNKYtfbHg/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBpcvuihJ6JnDmm_pPisne78u2BsQ' },
    { titulo: 'Inception', imagem: 'https://m.media-amazon.com/images/I/912AErFSBHL._AC_UF894,1000_QL80_.jpg' },
    { titulo: 'Interstellar', imagem: 'https://m.media-amazon.com/images/I/91FhSXlwgjL._AC_UF894,1000_QL80_.jpg' }
  ];

  // mostra os filmes quando o botão é clicado
  iniciarApp() {
    this.mostrarPreview = true;
  }
}