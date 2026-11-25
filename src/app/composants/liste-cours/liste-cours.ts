import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Cours } from '../../donnees/cours';
import { Catalogue } from '../../services/catalogue';
import { FiltreCours } from '../../pipes/filtre-cours-pipe';
import { TriCours } from '../../pipes/tri-cours-pipe';

@Component({
  selector: 'app-liste-cours',
  imports: [FormsModule, FiltreCours, TriCours, UpperCasePipe, RouterLink],
  templateUrl: './liste-cours.html',
  styleUrl: './liste-cours.css'
})
export class ListeCours {
  private catalogue = inject(Catalogue);

  recherche = '';
  tri: 'asc' | 'desc' = 'asc';
  cours: Cours[] = this.catalogue.lister();
}
