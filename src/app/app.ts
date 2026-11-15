import { Component } from '@angular/core';
import { EnTete } from './composants/en-tete/en-tete';
import { ListeCours, Cours } from './composants/liste-cours/liste-cours';
import { DetailsCours } from './composants/details-cours/details-cours';
import { PiedPage } from './composants/pied-page/pied-page';

@Component({
  selector: 'app-root',
  imports: [EnTete, ListeCours, DetailsCours, PiedPage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  coursSelectionne: Cours | null = null;

  onSelectionCours(c: Cours) {
    this.coursSelectionne = c;
  }
}