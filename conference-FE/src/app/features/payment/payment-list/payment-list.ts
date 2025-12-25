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
  paymentForm: FormGroup;   // ✅ renamed to match template
  editingPaymentId: number | null = null; // ✅ renamed to match template

  constructor(
    private paymentService: PaymentService,
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this.paymentForm = this.fb.group({
      registration_id: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(1)]],
      currency: ['MYR', Validators.required],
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
    this.http.get<any[]>('http://localhost:8081/api/registrations')
      .subscribe(data => this.registrations = data);
  }

  submitPayment(): void {   // ✅ renamed to match template
    if (this.editingPaymentId) {
      this.paymentService.update(this.editingPaymentId, this.paymentForm.value).subscribe(() => {
        this.editingPaymentId = null;
        this.paymentForm.reset({ currency: 'MYR', status: 'PENDING' });
        this.loadPayments();
      });
    } else {
      this.paymentService.create(this.paymentForm.value).subscribe(() => {
        this.paymentForm.reset({ currency: 'MYR', status: 'PENDING' });
        this.loadPayments();
      });
    }
  }

  editPayment(pay: Payment): void {   // ✅ renamed to match template
    this.editingPaymentId = pay.payment_id; // ✅ use payment_id to match template
    this.paymentForm.patchValue(pay);
  }

  deletePayment(id: number): void {   // ✅ renamed to match template
    this.paymentService.delete(id).subscribe(() => this.loadPayments());
  }
}
