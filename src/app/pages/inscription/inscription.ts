import { Component, Input, OnInit, inject } from '@angular/core';
import { nomComplet } from '../../validators/nom-complet';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Cours } from '../../donnees/cours';
import { Session } from '../../services/session';
import { Catalogue } from '../../services/catalogue';
import { Inscriptions } from '../../services/inscriptions';

@Component({
  selector: 'app-inscription',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css'
})
export class Inscription implements OnInit {

  private session = inject(Session);
  private catalogue = inject(Catalogue);
  private inscriptions = inject(Inscriptions);

  @Input() id = '';
  confirmation = '';

  form = new FormGroup({
    nom: new FormControl('', [
      Validators.required,
      nomComplet
    ]),
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    telephone: new FormControl('', [
      Validators.pattern(/^[0-9]{8}$/)
    ]),
    niveau: new FormControl('', [
      Validators.required
    ]),
    motivation: new FormControl('', [
      Validators.required,
      Validators.minLength(20)
    ]),
    conditions: new FormControl(false, [
      Validators.requiredTrue
    ])
  });

  envoyer() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const cours = this.cours;
    if (!cours) return;

    // Empêche une double inscription, même si le bouton est contourné
    if (this.inscriptions.estInscrit(cours.id)) {
      this.confirmation = `Vous êtes déjà inscrit à « ${cours.titre} ».`;
      return;
    }

    const { nom, email, niveau } = this.form.getRawValue();

    this.inscriptions.ajouter({
      coursId: cours.id,
      nom: nom ?? '',
      email: email ?? '',
      niveau: niveau ?? '',
      date: new Date()
    });

    this.confirmation =
      `Merci ${nom} ! Votre inscription à « ${cours.titre} » est enregistrée. ` +
      `Un message de confirmation sera envoyé à ${email}.`;

    this.form.reset();
  }

  get cours(): Cours | undefined {
    return this.catalogue.trouver(Number(this.id));
  }

  ngOnInit() {
    this.form.patchValue({
      nom: this.session.nom()
    });
  }

  get nom() { return this.form.controls.nom; }
  get email() { return this.form.controls.email; }
  get telephone() { return this.form.controls.telephone; }
  get niveau() { return this.form.controls.niveau; }
  get motivation() { return this.form.controls.motivation; }
  get conditions() { return this.form.controls.conditions; }
}
