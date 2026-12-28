import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuperherosPageComponent } from './superheros-page.component';
import { SuperheroService } from '../../services/superhero.service';

describe('SuperherosPageComponent', () => {
  let component: SuperherosPageComponent;
  let fixture: ComponentFixture<SuperherosPageComponent>;

  const heroes = ['Batman', 'Flash', 'Hulk', 'Storm', 'Venom'].map((name, index) => ({
    id: String(index),
    name,
    image: '',
  }));

  const getListedNames = (): string[] =>
    Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('app-superheros-list h3')).map(
      (title) => title.textContent!.trim(),
    );

  const clickPaginator = (direction: 'next' | 'previous'): void => {
    fixture.nativeElement.querySelector(`.mat-mdc-paginator-navigation-${direction}`).click();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuperherosPageComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(SuperherosPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    TestBed.inject(HttpTestingController)
      .expectOne(TestBed.inject(SuperheroService).API_ULR)
      .flush(heroes);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show only the first 3 superheroes', () => {
    expect(getListedNames()).toEqual(['Batman', 'Flash', 'Hulk']);
  });

  it('should move between pages', () => {
    clickPaginator('next');
    expect(getListedNames()).toEqual(['Storm', 'Venom']);

    clickPaginator('previous');
    expect(getListedNames()).toEqual(['Batman', 'Flash', 'Hulk']);
  });

  it('should show more superheroes when the page size changes', () => {
    component.handlePageEvent({ pageIndex: 0, pageSize: 5, length: heroes.length });
    fixture.detectChanges();

    expect(getListedNames()).toEqual(['Batman', 'Flash', 'Hulk', 'Storm', 'Venom']);
  });
});
