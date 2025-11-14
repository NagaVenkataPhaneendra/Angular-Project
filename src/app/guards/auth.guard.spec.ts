import { TestBed } from '@angular/core/testing';

import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  const executeGuard = (...guardParameters: [any?, any?]) =>
    new AuthGuard({ isLoggedIn: () => true } as any, { navigate: () => {} } as any).canActivate(guardParameters[0]);

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
