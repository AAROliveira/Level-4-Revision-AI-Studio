import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  totalStardust = signal(0);
  masteredLessons = signal<Set<number>>(new Set());

  isMastered = (lessonId: number) => computed(() => this.masteredLessons().has(lessonId));

  addStardust(amount: number) {
    this.totalStardust.update(current => current + amount);
  }

  masterLesson(lessonId: number) {
    this.masteredLessons.update(currentSet => {
      currentSet.add(lessonId);
      return new Set(currentSet); // Return new set to trigger change detection
    });
  }
}
