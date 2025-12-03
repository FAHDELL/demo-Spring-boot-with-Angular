import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { StudentsService } from '../services/students.service';
import { Payment } from '../model/students/students.module';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-student-details',
  standalone: false,
  templateUrl: './student-details.component.html',
  styleUrl: './student-details.component.css',
})
export class StudentDetailsComponent implements OnInit {
  studentCode!: string;
  studentPayments!: Array<Payment>;
  paymentDataSource!: MatTableDataSource<Payment>;
  public displayedColumns: string[] = [
    'id',
    'date',
    'amount',
    'type',
    'status',
    'firstname',
    'details',
  ];

  constructor(
    private route: ActivatedRoute,
    private studentService: StudentsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.studentCode = this.route.snapshot.params['code'];
    this.studentService.getStudentPayments(this.studentCode).subscribe({
      next: (data) => {
        this.studentPayments = data;
        this.paymentDataSource = new MatTableDataSource<Payment>(
          this.studentPayments
        );
      },
      error: (err) => {
        console.log();
      },
    });
  }

  newPayment() {
    this.router.navigateByUrl(`/admin/new-payment/${this.studentCode}`);
  }

  paymentDetails(element : Payment){
    this.router.navigateByUrl(`/admin/payment-details/${element.id}`);
  }
}
