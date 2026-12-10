import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Superhero } from '../models/superhero.model';
import { SUPERHERO_IMAGES } from '../pages/superheros-page/form-config/images-data';

@Component({
  selector: 'app-superheros-list',
  imports: [MatListModule, MatButtonModule, MatIconModule],
  standalone: true,
  templateUrl: './superheros-list.component.html',
  styleUrl: './superheros-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SuperherosListComponent {
  superherosList = input.required<Superhero[]>();
  deleteAction = output<string>();
  editAction = output<string>();
  superherosImages = signal<any>(SUPERHERO_IMAGES);

  getImageUrl(superhero: Superhero): string {
    console.log('superheroImage', superhero.image);
    return superhero.image ?? '';
  }

  onDeleteSuperhero(id: string) {
    this.deleteAction.emit(id);
  }

  onEditAction(id: string) {
    this.editAction.emit(id);
  }
}
