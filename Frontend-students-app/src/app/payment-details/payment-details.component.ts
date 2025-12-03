import { Component, OnInit } from '@angular/core';
import { StudentsService } from '../services/students.service';
import { ActivatedRoute, Route } from '@angular/router';

@Component({
  selector: 'app-payment-details',
  standalone: false,
  templateUrl: './payment-details.component.html',
  styleUrl: './payment-details.component.css',
})
export class PaymentDetailsComponent implements OnInit {
  paymentId!: number;
  pdfFileUrl : any;

  constructor(
    private studentService: StudentsService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.paymentId = this.route.snapshot.params['id'];
    this.studentService.getPaymentDetails(this.paymentId).subscribe({
      next : data=>{
        let blob  = new Blob([data],{type:'application/pdf'})
        this.pdfFileUrl = window.URL.createObjectURL(blob);

      },
      error : err=>{
        console.log(err)
      }
    });
  }

  afterLoadComplete(event :any){
    
  }
}
