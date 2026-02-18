import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppCardComponent } from '../../components/ui/card.component';
import { AppEmptyStateComponent } from '../../components/ui/empty-state.component';
import { CourseCardComponent } from '../../components/course-card/course-card.component';
import { OnlineCourseService, OnlineCourseRequestDto, OnlineCourseResponseDto } from '../../core/online-course.service';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, AppCardComponent, AppEmptyStateComponent, CourseCardComponent],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.scss']
})
export class CoursesComponent implements OnInit {
  courses: OnlineCourseResponseDto[] = [];

  showCreateModal = false;
  showEditModal = false;
  formError = '';

  newCourse: OnlineCourseRequestDto = {
    title: '',
    description: '',
    level: 'A1',
    tutorId: 0
  };

  editingCourse: OnlineCourseResponseDto | null = null;
  editCourse: OnlineCourseRequestDto = {
    title: '',
    description: '',
    level: 'A1',
    tutorId: 0
  };

  isLoading = false;
  loadError = '';

  constructor(private courseService: OnlineCourseService) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  openCreateModal(): void {
    this.showCreateModal = true;
  }

  closeCreateModal(): void {
    this.showCreateModal = false;
    this.formError = '';
    this.resetNewCourse();
  }

  saveNewCourse(): void {
    if (!this.newCourse.title || !this.newCourse.level || !this.newCourse.tutorId) {
      this.formError = 'Please provide a title, level, and tutor ID.';
      return;
    }

    this.formError = '';
    this.isLoading = true;
    this.courseService.addCourse({
      ...this.newCourse,
      tutorId: Number(this.newCourse.tutorId)
    }).subscribe({
      next: (response) => {
        this.courses = [response.data, ...this.courses];
        this.isLoading = false;
        this.closeCreateModal();
      },
      error: () => {
        this.isLoading = false;
        this.formError = 'Failed to save the course. Please try again.';
      }
    });
  }

  private resetNewCourse(): void {
    this.newCourse = {
      title: '',
      description: '',
      level: 'A1',
      tutorId: 0
    };
  }

  // Edit Course Methods
  openEditModal(course: OnlineCourseResponseDto): void {
    this.editingCourse = course;
    this.editCourse = {
      title: course.title,
      description: course.description || '',
      level: course.level,
      tutorId: course.tutorId
    };
    this.showEditModal = true;
    this.formError = '';
  }

  closeEditModal(): void {
    this.showEditModal = false;
    this.editingCourse = null;
    this.formError = '';
  }

  saveEditCourse(): void {
    if (!this.editCourse.title || !this.editCourse.level || !this.editCourse.tutorId || !this.editingCourse) {
      this.formError = 'Please provide a title, level, and tutor ID.';
      return;
    }

    this.formError = '';
    this.isLoading = true;
    this.courseService.updateCourse(this.editingCourse.id, {
      ...this.editCourse,
      tutorId: Number(this.editCourse.tutorId)
    }).subscribe({
      next: (response) => {
        const index = this.courses.findIndex(c => c.id === this.editingCourse!.id);
        if (index !== -1) {
          this.courses[index] = response.data;
        }
        this.isLoading = false;
        this.closeEditModal();
      },
      error: () => {
        this.isLoading = false;
        this.formError = 'Failed to update the course. Please try again.';
      }
    });
  }

  // Delete Course Method
  deleteCourse(course: OnlineCourseResponseDto): void {
    const confirmDelete = confirm(`Are you sure you want to delete "${course.title}"?`);
    if (!confirmDelete) return;

    this.isLoading = true;
    this.courseService.deleteCourse(course.id).subscribe({
      next: () => {
        this.courses = this.courses.filter(c => c.id !== course.id);
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        alert('Failed to delete the course. Please try again.');
      }
    });
  }

  private loadCourses(): void {
    this.isLoading = true;
    this.loadError = '';
    this.courseService.getAllCourses().subscribe({
      next: (response) => {
        this.courses = response.data || [];
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.loadError = 'Unable to load courses from the backend.';
      }
    });
  }
}
