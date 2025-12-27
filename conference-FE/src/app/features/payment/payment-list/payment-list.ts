import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { PaymentService, Payment } from '../../../services/payment';

@Component({
  selector: 'app-payment-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './payment-list.html',
  styleUrls: ['./payment-list.css']
})
export class PaymentListComponent implements OnInit {
  payments: Payment[] = [];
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
      status: ['PENDING']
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
    // This fetches registrations which should include user and conference info
    this.http.get<any[]>('http://localhost:8081/api/registrations').subscribe({
      next: (data) => {
        console.log('Registrations for dropdown:', data);
        this.registrations = data;
      },
      error: (err) => console.error('Could not load registrations', err)
    });
  }

  submitPayment(): void {
    if (this.editingPaymentId) {
      this.paymentService.update(this.editingPaymentId, this.paymentForm.value).subscribe(() => {
        this.resetForm();
        this.loadPayments();
      });
    } else {
      this.paymentService.create(this.paymentForm.value).subscribe(() => {
        this.resetForm();
        this.loadPayments();
      });
    }
  }

  editPayment(pay: Payment): void {
    this.editingPaymentId = pay.payment_id;
    this.paymentForm.patchValue(pay);
  }

  deletePayment(id: number): void {
    if(confirm('Delete this payment record?')) {
      this.paymentService.delete(id).subscribe(() => this.loadPayments());
    }
  }

  private resetForm(): void {
    this.editingPaymentId = null;
    this.paymentForm.reset({ currency: 'USD', status: 'PENDING' });
  }
}
