import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FilmeService } from '../services/filme.service';

@Component({
  selector: 'app-filmes',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './filmes.page.html',
  styleUrls: ['./filmes.page.scss'],
})
export class FilmesPage implements OnInit {

  filmes: any[] = [];

  constructor(private filmeService: FilmeService) {}

  ngOnInit() {
    this.carregarFilmes();
  }

  carregarFilmes() {
    this.filmeService.getFilmes().subscribe((dados: any) => {
      this.filmes = dados.Search;
      console.log(this.filmes);
    });
  }
}
