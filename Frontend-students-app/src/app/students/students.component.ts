import { Router, Routes } from '@angular/router';
import {
  Component,
  OnInit,
  NgModule,
  ViewChild,
  AfterViewInit,
  viewChild,
} from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { StudentsService } from '../services/students.service';
import { Student } from '../model/students/students.module';

@Component({
  selector: 'app-students',
  standalone: false,
  templateUrl: './students.component.html',
  styleUrl: './students.component.css',
})
export class StudentsComponent implements OnInit {
  public students!: Array<Student>;
  public dataSource!: MatTableDataSource<Student>;
  public displayedColumns = ['id', 'firstName', 'lastName', 'code', 'payments'];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private router: Router, private studentServe: StudentsService) {}

  ngOnInit(): void {
    /*
    this.students = [];
    for (let i = 1; i < 100; i++) {
      this.students.push({
        id: i,
        firstName: Math.random().toString(20),
        lastName: Math.random().toString(20),
      });
      this.dataSource = new MatTableDataSource(this.students);
    }
      */

    this.studentServe.getStudents().subscribe({
      next: (data) => {
        console.log(data);
        this.students = data;
        //this.dataSource = new MatPaginator<Student>(this.students);
        this.dataSource = new MatTableDataSource<Student>(this.students);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  /*
  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
*/

  filterStudents(event: Event) {
    let value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value;
  }

  getPayments(Student: Student) {
    this.router.navigateByUrl(`/admin/student-details/${Student.code}`);
  }
}
