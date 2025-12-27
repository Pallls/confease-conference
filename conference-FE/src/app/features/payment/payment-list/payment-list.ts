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

  constructor(private paymentService: PaymentService, private fb: FormBuilder, private http: HttpClient) {
    this.paymentForm = this.fb.group({
      registration_id: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(1)]],
      currency: ['MYR', Validators.required],
      status: ['paid'] // Default to paid as you requested for completed payments
    });
  }

  ngOnInit(): void {
    this.loadPayments();
    this.loadRegistrations();
  }

  loadPayments(): void {
    this.paymentService.getAll().subscribe(data => this.payments = data);
  }

  loadRegistrations(): void {
    this.http.get<any[]>('http://localhost:8081/api/registrations').subscribe(data => this.registrations = data);
  }

  submitPayment(): void {
    if (this.editingPaymentId) {
      this.paymentService.update(this.editingPaymentId, this.paymentForm.value).subscribe(() => this.reset());
    } else {
      this.paymentService.create(this.paymentForm.value).subscribe(() => this.reset());
    }
  }

  deletePayment(id: number): void {
    if(confirm('Delete this record?')) {
      this.paymentService.delete(id).subscribe(() => this.loadPayments());
    }
  }

  editPayment(pay: any): void {
    this.editingPaymentId = pay.payment_id;
    this.paymentForm.patchValue(pay);
  }

  private reset() {
    this.editingPaymentId = null;
    this.paymentForm.reset({ currency: 'MYR', status: 'paid' });
    this.loadPayments();
  }
}
