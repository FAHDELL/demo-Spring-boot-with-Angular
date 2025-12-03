import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { PaymentType } from '../model/students/students.module';
import { StudentsService } from '../services/students.service';

@Component({
  selector: 'app-new-payment',
  standalone: false,
  templateUrl: './new-payment.component.html',
  styleUrl: './new-payment.component.css',
})
export class NewPaymentComponent implements OnInit {
  paymentFormGroup!: FormGroup;
  studentcode!: string;
  paymentTypes: string[] = [];
  pdfFileUrl!: string;
  showFilePayment: boolean = false;

  constructor(
    private fb: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private studentService: StudentsService
  ) {}

  ngOnInit(): void {
    this.studentcode = this.activatedRoute.snapshot.params['studentcode'];

    for (let elt in PaymentType) {
      let value = PaymentType[elt];
      if (typeof value === 'string') {
        this.paymentTypes.push(value);
      }
    }
    this.paymentFormGroup = this.fb.group({
      date: this.fb.control(''),
      amount: this.fb.control(''),
      type: this.fb.control(''),
      studentcode: this.fb.control(this.studentcode),
      //studentcode: this.fb.control(''),
      fileSource: this.fb.control(''),
      fileName: this.fb.control(''),
    });
  }

  selectFile(event: any) {
    if (event.target.files.length > 0) {
      this.showFilePayment = true;
      let file = event.target.files[0];
      this.paymentFormGroup.patchValue({
        fileSource: file,
        fileName: file.name,
      });
      this.pdfFileUrl = window.URL.createObjectURL(file);
    }
  }

  savePayment() {
    let date: Date = new Date(this.paymentFormGroup.value.date);
    let formatDate =
      date.getDate() + '/' + (date.getMonth() + 1) + '/' + date.getFullYear();
    let formData: FormData = new FormData();
    formData.set('date', formatDate);
    formData.set('amount', this.paymentFormGroup.value.amount);
    formData.set('type', this.paymentFormGroup.value.type);
    formData.set('studentcode', this.paymentFormGroup.value.studentcode);
    formData.set('file', this.paymentFormGroup.value.fileSource);
    this.studentService.savePayments(formData).subscribe({
      next: (data) => {
        alert('saved payement succesfully!!!');
        this.showFilePayment = false;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  afterLoadComplete(event: any) {
    console.log('ok');
  }
}
