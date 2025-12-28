import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { PaymentService, Payment } from '../../../services/payment';

@Component({
  selector: 'app-payment-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './payment-list.html'
})
export class PaymentListComponent implements OnInit {
  payments: any[] = [];
  registrations: any[] = [];
  paymentForm: FormGroup;
  editingPaymentId: number | null = null;

  constructor(
    private paymentService: PaymentService,
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this.paymentForm = this.fb.group({
      registration_id: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(1)]],
      currency: ['USD', Validators.required],
      status: ['paid']
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    // Load existing payments
    this.paymentService.getAll().subscribe(data => this.payments = data);
    // Load registrations for the dropdown (including user details)
    this.http.get<any[]>('http://localhost:8081/api/registrations').subscribe(data => {
      this.registrations = data;
    });
  }

  submitPayment(): void {
    if (this.editingPaymentId) {
      this.paymentService.update(this.editingPaymentId, this.paymentForm.value).subscribe(() => this.reset());
    } else {
      this.paymentService.create(this.paymentForm.value).subscribe(() => this.reset());
    }
  }

  editPayment(pay: any): void {
    this.editingPaymentId = pay.payment_id;
    this.paymentForm.patchValue({
      registration_id: pay.registration_id,
      amount: pay.amount,
      currency: pay.currency,
      status: pay.status
    });
  }

  deletePayment(id: number): void {
    if(confirm('Are you sure you want to delete this payment record?')) {
      this.paymentService.delete(id).subscribe(() => this.loadData());
    }
  }

  // FIXED: Removed 'private' so HTML can access this
  reset(): void {
    this.editingPaymentId = null;
    this.paymentForm.reset({ currency: 'USD', status: 'paid' });
    this.loadData();
  }
}
