import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClienteComponente } from './cliente-componente';

describe('ClienteComponente', () => {
  let component: ClienteComponente;
  let fixture: ComponentFixture<ClienteComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClienteComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(ClienteComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
