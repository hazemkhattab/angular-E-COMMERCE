import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { preventGuardeGuard } from './prevent-guarde-guard';

describe('preventGuardeGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => preventGuardeGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
