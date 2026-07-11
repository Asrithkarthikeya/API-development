import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { StudentService } from '../services/student.service';
import { Student } from '../models/student';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student.component.html',
})
export class StudentComponent implements OnInit {
  students: Student[] = [];

  studentForm!: FormGroup;

  editMode = false;

  today = new Date().toISOString().split('T')[0];

  constructor(
    private fb: FormBuilder,
    private service: StudentService,
  ) {}

  ngOnInit() {
    this.studentForm = this.fb.group({
      id: [0],

      name: ['', [Validators.required, Validators.pattern('^[A-Za-z ]+$')]],

      dob: ['', Validators.required],

      totalMarks: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],

      cgpa: [
        '',
        [Validators.required, Validators.pattern('^[0-9]+(\\.[0-9]+)?$')],
      ],

      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],

      address: [''],

      email: ['', [Validators.required, Validators.email]],

      course: ['', [Validators.required, Validators.pattern('^[A-Za-z. ]+$')]],

      graduationYear: [
        '',
        [Validators.required, Validators.pattern('^[0-9]{4}$')],
      ],
    });

    this.loadStudents();
  }

  // GET ALL

  loadStudents() {
    this.service.getStudents().subscribe((res) => {
      this.students = res;
    });
  }

  // POST

  save() {
    if (this.studentForm.invalid) return;

    if (this.editMode) {
      this.updateStudent();
    } else {
      this.addStudent();
    }
  }

  addStudent() {
    this.service
      .addStudent(this.studentForm.value)

      .subscribe(() => {
        alert('Student Added');

        this.loadStudents();

        this.studentForm.reset();
      });
  }

  // GET BY ID

  edit(id: number) {
    this.service
      .getStudent(id)

      .subscribe((res) => {
        this.studentForm.patchValue(res);

        this.editMode = true;
      });
  }

  // PUT

  updateStudent() {
    const id = this.studentForm.value.id;

    this.service
      .updateStudent(id, this.studentForm.value)

      .subscribe(() => {
        alert('Updated Successfully');

        this.loadStudents();

        this.cancel();
      });
  }

  // DELETE

  delete(id: number) {
    if (confirm('Delete Student?')) {
      this.service
        .deleteStudent(id)

        .subscribe(() => {
          alert('Deleted Successfully');

          this.loadStudents();
        });
    }
  }

  cancel() {
    this.studentForm.reset();

    this.editMode = false;
  }
}
