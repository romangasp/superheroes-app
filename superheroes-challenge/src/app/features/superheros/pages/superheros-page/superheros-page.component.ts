import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  computed,
  signal,
  ViewChild,
} from '@angular/core';
import { SuperherosListComponent } from '../../superheros-list/superheros-list.component';
import { superheroStore } from '../../store/superhero.store';
import { MatDialog } from '@angular/material/dialog';
import { DialogComponent } from '../../../../shared/dialog/dialog.component';
import { SpinnerComponent } from '../../../../shared/spinner/spinner.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FORM_CONFIG, heroDataInit } from './form-config/superhero-form.config';
import { FormComponent } from '../../../../shared/form/form.component';
import { Superhero } from '../../models/superhero.model';
import { EmptyMessageComponent } from '../../../../shared/empty-message/empty-message.component';
import { InputComponent } from '../../../../shared/input/input.component';
import { FormControl } from '@angular/forms';
import { AlertService } from '../../../../core/services/alert-service/alert.service';
import { SUPERHERO_IMAGES } from './form-config/images-data';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-superheros-page',
  imports: [
    SuperherosListComponent,
    SpinnerComponent,
    MatButtonModule,
    MatIconModule,
    FormComponent,
    EmptyMessageComponent,
    InputComponent,
    MatPaginatorModule,
  ],
  templateUrl: './superheros-page.component.html',
  styleUrl: './superheros-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class SuperherosPageComponent implements OnInit {
 
  public readonly superheroStore = inject(superheroStore);
  private readonly dialog = inject(MatDialog);
  private readonly alertService = inject(AlertService);
  readonly formConfig = FORM_CONFIG;
  isAddHero = signal<boolean>(false);
  isEditHero = signal<boolean>(false);
  heroId = signal<string>('');
  pageIndex = signal(0);
  pageSize = signal<number>(3);
  superheroData = signal<Superhero>(heroDataInit);
  readonly searchControl = new FormControl('');
  imagesList = SUPERHERO_IMAGES;
  selected= signal<string>('');
    pageList = computed(()=> {
    const start = this.pageIndex() * this.pageSize();
    const end = start + this.pageSize();
    return this.superheroStore.filteredSuperheros().slice(start,end);
  })

  @ViewChild(FormComponent) formComponent!: FormComponent;

  ngOnInit(): void {
    this.superheroStore.loadSuperheros();
    console.log('add ngOninit',this.isAddHero())
    console.log('edir ngOninit',this.isEditHero())
    console.log('data', this.superheroData())
  }

  openDeleteDialog(id: string) {
    const dialogRef = this.dialog.open(DialogComponent, {
      width: '350px',
      data: {
        title: 'Eliminar superheroe',
        confirmText: 'Eliminar',
        cancelText: 'Aceptar',
      },
    });

    dialogRef.afterClosed().subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.superheroStore.deleteSuperhero(id).subscribe({
          next: () => {
            this.alertService.success('Superhéroe creado correctamente', 'Cerrar');
          },
          error: (error) => {
            this.alertService.error('No se pudo eliminar el superhéroe', 'Cerrar');
            console.error(error);
          },
        });
      }
    });
  }

  openEditForm(id: string): void {
    this.isAddHero.set(false);
    this.heroId.set(id);
    this.superheroStore.getSuperhero(id).subscribe({
      next: (data) => {
        this.superheroData.set(data);
        this.isEditHero.set(true);
        this.selected.set(data.image || "")
      },
      error: (error) => {
        console.error(error);
      },      
    });
  }

  addHero(): void {
    this.isAddHero.set(!this.isAddHero());
    this.isEditHero.set(false);

    this.superheroData.set(heroDataInit);
  }

  /*eslint-disable*/ //@ts-ignore
  handleFormSubmit(formData: any) {
    console.log('heroID',this.heroId())

    if(this.isEditHero()) {
      return this.superheroStore.updateSuperhero({...this.superheroData(), ...formData}).subscribe({
        next: () => {
        this.alertService.success('Superhéroe editado correctamente', 'Cerrar');
        this.formComponent.resetForm();
        this.superheroData.set(heroDataInit);
        this.isEditHero.set(false);
        this.selected.set('');
      },
      error: () => {
        this.alertService.error('No se pudo editar el superhéroe', 'Cerrar');
        this.isEditHero.set(false);
      },})
    }
    console.log('DatosCreate:', formData);
    this.superheroStore.createSuperhero({...formData,image: this.superheroData().image}).subscribe({
      next: () => {
        this.alertService.success('Superhéroe creado correctamente', 'Cerrar');
        this.formComponent.resetForm();
        this.selected.set('');
      },
      error: () => {
        this.alertService.error('No se pudo crear el superhéroe', 'Cerrar');
      },
      
    });
  }

  updateSearchInput(event: string) {
    this.superheroStore.searchInput.set(event);
  }

  // isSuperheroSelected(key: string): boolean{
  //   return key === this.selected();
  // }

  selectSuperhero(superhero: string): void {
    console.log('superhero selected',superhero)
    //this.selected.set(superhero);
    this.selected.update(current => (current === superhero ? current: superhero));
    this.superheroData.set({...this.superheroData(),image: this.selected()})
  } 

  handleFormCancel() {
    this.isAddHero.set(false);
    this.isEditHero.set(false);
    this.selected.set('');
  }

    handlePageEvent(event: PageEvent) {
    console.log('event',event)
    //const totalPages = signal<number>(0);
    // let totalPages: number = this.listLength() / this.pageSize();
    // let pageList = computed(() => this.superherosList().slice(this.pageIndex(),totalPages))
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }
}
