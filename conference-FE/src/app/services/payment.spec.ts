import { TestBed } from '@angular/core/testing';

import { PaymentList } from './payment-list';

describe('PaymentList', () => {
  let service: PaymentList;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PaymentList);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
