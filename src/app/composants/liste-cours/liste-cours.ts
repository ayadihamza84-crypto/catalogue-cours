import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Cours, COURS } from '../../donnees/cours';
import { FiltreCours } from '../../pipes/filtre-cours-pipe';
import { TriCours } from '../../pipes/tri-cours-pipe';

@Component({
  selector: 'app-liste-cours',
  imports: [FormsModule, FiltreCours, TriCours, UpperCasePipe, RouterLink],
  templateUrl: './liste-cours.html',
  styleUrl: './liste-cours.css'
})
export class ListeCours {
  recherche = '';
  tri: 'asc' | 'desc' = 'asc';
  cours: Cours[] = COURS;
}