import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { ContentService } from './services/content.service';
import { ProgressService } from './services/progress.service';
import { Lesson } from './models/content.model';
import { LessonViewComponent } from './components/lesson-view/lesson-view.component';

@Component({
  selector: 'app-root',
  template: `
    <div class="bg-gray-900 text-white min-h-screen font-sans">
      <header class="bg-gray-800 p-4 shadow-md flex justify-between items-center sticky top-0 z-10">
        <h1 class="text-3xl font-bold text-purple-400">Galaxy Grammar</h1>
        <div class="flex items-center space-x-2">
          <span class="text-yellow-400 text-2xl">✨</span>
          <span class="text-xl font-semibold">{{ totalStardust() }} Stardust</span>
        </div>
      </header>

      <main class="p-8">
        @if (selectedLesson(); as lesson) {
          <app-lesson-view [lesson]="lesson" (back)="goBack()"></app-lesson-view>
        } @else {
          <div>
            <h2 class="text-2xl font-semibold mb-6 text-cyan-300">Choose a Planet to Explore</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (lesson of lessons(); track lesson.id) {
                <div 
                  class="bg-gray-800 rounded-lg shadow-lg overflow-hidden transform transition-transform hover:scale-105 cursor-pointer border-2 border-transparent hover:border-purple-500"
                  (click)="selectLesson(lesson)">
                  <div class="p-6">
                    <div class="flex justify-between items-start">
                      <div>
                        <h3 class="text-xl font-bold text-white">{{ lesson.title }}</h3>
                        <p class="text-purple-300 mt-1">{{ lesson.planetName }}</p>
                      </div>
                      @if (progressService.isMastered(lesson.id)()) {
                        <span class="text-yellow-400 text-2xl" title="Mastered">⭐</span>
                      }
                    </div>
                    <p class="text-gray-400 mt-4">{{ lesson.grammar.focus }}</p>
                    <button class="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded transition-colors">
                      Start Lesson
                    </button>
                  </div>
                </div>
              }
            </div>
          </div>
        }
      </main>
    </div>
  `,
  imports: [CommonModule, LessonViewComponent, NgOptimizedImage],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private contentService = inject(ContentService);
  progressService = inject(ProgressService);

  lessons = signal<Lesson[]>([]);
  selectedLesson = signal<Lesson | null>(null);
  totalStardust = this.progressService.totalStardust;

  constructor() {
    this.lessons.set(this.contentService.getLessons());
  }

  selectLesson(lesson: Lesson): void {
    this.selectedLesson.set(lesson);
  }

  goBack(): void {
    this.selectedLesson.set(null);
  }
}
