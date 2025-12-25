import { TestBed } from '@angular/core/testing';

import { Registraion } from './registraion';

describe('Registraion', () => {
  let service: Registraion;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Registraion);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
