import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Payment, Student } from '../model/students/students.module';

@Injectable({
  providedIn: 'root',
})
export class StudentsService {
  constructor(private http: HttpClient) {}

  public getAllPayments(): Observable<Array<Payment>> {
    return this.http.get<Array<Payment>>(`${environment.backendHost}/payments`);
  }

  public getStudents(): Observable<Array<Student>> {
    return this.http.get<Array<Student>>(`${environment.backendHost}/students`);
  }

  public getStudentPayments(code: string): Observable<Array<Payment>> {
    return this.http.get<Array<Payment>>(
      `${environment.backendHost}/students/${code}/payments`
    );
  }

  public savePayments(formData: any): Observable<Payment> {
    return this.http.post<Payment>(
      `${environment.backendHost}/Payments`,
      formData
    );
  }

  public getPaymentDetails(paymentId: number) {
    return this.http.get(
      `${environment.backendHost}/paymentFile/${paymentId}`,
      { responseType: 'blob' }
    );
  }
}
