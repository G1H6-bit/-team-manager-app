import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeamMember } from './models/team-member.model';

type ViewMode = 'card' | 'list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  // ----- Component State -----
  departments: string[] = ['Development', 'Marketing', 'Design'];

  members: TeamMember[] = [
    { id: 1, name: 'Ahmed', age: 28, department: 'Development', available: true },
    { id: 2, name: 'Esraa', age: 24, department: 'Development', available: true },
    { id: 3, name: 'Sara', age: 31, department: 'Marketing', available: false },
    { id: 4, name: 'Omar', age: 26, department: 'Design', available: true }
  ];

  selectedDepartment = 'All';
  viewMode: ViewMode = 'card';

  // ----- Form State -----
  newMember = {
    name: '',
    age: null as number | null,
    department: this.departments[0],
    available: true
  };

  formErrors: string[] = [];
  private nextId = this.members.length + 1;

  // ----- Derived data -----
  get filteredMembers(): TeamMember[] {
    if (this.selectedDepartment === 'All') {
      return this.members;
    }
    return this.members.filter((m) => m.department === this.selectedDepartment);
  }

  // ----- Actions -----
  addMember(): void {
    this.formErrors = [];

    const trimmedName = this.newMember.name.trim();

    if (!trimmedName) {
      this.formErrors.push('Name is required.');
    }

    if (this.newMember.age === null || this.newMember.age === undefined || (this.newMember.age as any) === '') {
      this.formErrors.push('Age is required.');
    } else if (this.newMember.age <= 0 || this.newMember.age > 100) {
      this.formErrors.push('Age must be a realistic number between 1 and 100.');
    }

    if (!this.newMember.department) {
      this.formErrors.push('Department is required.');
    }

    if (this.formErrors.length > 0) {
      return;
    }

    const member: TeamMember = {
      id: this.nextId++,
      name: trimmedName,
      age: this.newMember.age as number,
      department: this.newMember.department,
      available: this.newMember.available
    };

    this.members = [...this.members, member];
    this.resetForm();
  }

  resetForm(): void {
    this.newMember = {
      name: '',
      age: null,
      department: this.departments[0],
      available: true
    };
    this.formErrors = [];
  }

  toggleAvailability(member: TeamMember): void {
    this.members = this.members.map((m) =>
      m.id === member.id ? { ...m, available: !m.available } : m
    );
  }

  setViewMode(mode: ViewMode): void {
    this.viewMode = mode;
  }

  setFilter(department: string): void {
    this.selectedDepartment = department;
  }
}
