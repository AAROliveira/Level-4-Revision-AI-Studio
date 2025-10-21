import { Component, ChangeDetectionStrategy, input, output, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Lesson, QuizQuestion } from '../../models/content.model';
import { GeminiService } from '../../services/gemini.service';
import { ProgressService } from '../../services/progress.service';

@Component({
  selector: 'app-lesson-view',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-gray-800 p-6 rounded-lg shadow-xl relative">
      <button (click)="goBack()" class="absolute top-4 right-4 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-full transition-colors">
        &larr; Back to Planets
      </button>

      <div class="flex items-center mb-6">
        <div>
          <h2 class="text-3xl font-bold text-cyan-300">{{ lesson().title }}</h2>
          <p class="text-xl text-purple-300">{{ lesson().planetName }}</p>
        </div>
        @if (isMastered()) {
          <span class="ml-4 text-yellow-400 text-3xl" title="Mastered">⭐</span>
        }
      </div>

      <!-- Grammar -->
      <section class="mb-8">
        <h3 class="text-2xl font-semibold text-white border-b-2 border-purple-500 pb-2 mb-4">Grammar Focus</h3>
        <p class="text-gray-300 mb-4">{{ lesson().grammar.focus }}</p>
        <div class="bg-gray-900 p-4 rounded-lg">
          <h4 class="font-semibold text-purple-300 mb-2">Examples:</h4>
          <ul class="list-disc list-inside space-y-2 text-gray-300">
            @for(example of lesson().grammar.examples; track $index) {
              <li>{{ example }}</li>
            }
          </ul>
        </div>
      </section>

      <!-- Vocabulary -->
      <section class="mb-8">
        <h3 class="text-2xl font-semibold text-white border-b-2 border-purple-500 pb-2 mb-4">Vocabulary</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          @for(item of lesson().vocabulary; track item.term) {
            <div class="bg-gray-900 p-4 rounded-lg">
              <p class="font-bold text-cyan-300">{{ item.term }}</p>
              <p class="text-gray-400">{{ item.definition }}</p>
              <p class="text-gray-500 italic mt-2">"{{ item.example }}"</p>
            </div>
          }
        </div>
      </section>

      <!-- Pronunciation -->
      <section class="mb-8">
        <h3 class="text-2xl font-semibold text-white border-b-2 border-purple-500 pb-2 mb-4">Pronunciation Practice</h3>
        <div class="bg-gray-900 p-4 rounded-lg space-y-2">
          @for(sentence of lesson().pronunciation; track $index) {
            <div class="flex items-center space-x-3">
              <button class="text-cyan-300 hover:text-cyan-500 text-2xl" title="Listen">🔊</button>
              <p class="text-gray-300">{{ sentence }}</p>
            </div>
          }
        </div>
      </section>

      <!-- Gemini Practice -->
      <section class="mb-8">
        <h3 class="text-2xl font-semibold text-white border-b-2 border-purple-500 pb-2 mb-4">Gemini Practice Zone</h3>
        <div class="bg-gray-900 p-4 rounded-lg text-center">
            <p class="text-gray-300 mb-4">Get a new practice sentence from our AI assistant!</p>
            <button (click)="getPracticeSentence()" [disabled]="isLoadingSentence()" class="bg-teal-500 hover:bg-teal-600 text-white font-bold py-2 px-6 rounded-lg transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed">
              @if(isLoadingSentence()) {
                <span>Thinking...</span>
              } @else {
                <span>Generate Sentence</span>
              }
            </button>
            @if(practiceSentence()) {
              <p class="mt-4 text-xl text-yellow-300 p-4 bg-gray-800 rounded-md">{{ practiceSentence() }}</p>
            }
        </div>
      </section>

      <!-- Quiz -->
      <section>
        <h3 class="text-2xl font-semibold text-white border-b-2 border-purple-500 pb-2 mb-4">Knowledge Check</h3>
        <div class="bg-gray-900 p-6 rounded-lg">
          @if (quizSubmitted()) {
            <div class="text-center">
                <h4 class="text-xl font-bold mb-2" [class]="quizScore() === 100 ? 'text-green-400' : 'text-yellow-400'">
                    Quiz Complete! Score: {{ quizScore() }}%
                </h4>
                @if (quizScore() === 100 && !isMastered()) {
                  <p class="text-yellow-300">Excellent! You've mastered this lesson and earned 10 stardust! ⭐</p>
                }
                @if (quizScore() < 100) {
                  <p class="text-gray-300">Good try! Review the lesson and try again to master it.</p>
                }
            </div>
          }

          <div class="space-y-6">
            @for(question of lesson().quiz; track $index) {
              <div>
                <p class="font-semibold text-lg text-white mb-2">{{ $index + 1 }}. {{ question.question }}</p>
                <div class="flex flex-col space-y-2">
                  @for(option of question.options; track $index) {
                    <button 
                      (click)="selectAnswer($parent.$index, option)"
                      [disabled]="quizSubmitted()"
                      class="text-left p-3 rounded-lg border-2 transition-colors"
                      [class]="getButtonClasses($parent.$index, option)">
                      {{ option }}
                    </button>
                  }
                </div>
              </div>
            }
          </div>

          @if (!quizSubmitted()) {
            <button (click)="submitQuiz()" [disabled]="Object.keys(quizAnswers()).length !== lesson().quiz.length" class="mt-6 w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed">
              Submit Answers
            </button>
          } @else {
             <button (click)="resetQuiz()" class="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors">
              Try Again
            </button>
          }
        </div>
      </section>

    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LessonViewComponent {
  lesson = input.required<Lesson>();
  back = output<void>();

  private geminiService = inject(GeminiService);
  private progressService = inject(ProgressService);

  quizAnswers = signal<{ [key: number]: string }>({});
  quizSubmitted = signal(false);
  practiceSentence = signal('');

  isLoadingSentence = this.geminiService.loading;
  isMastered = computed(() => this.progressService.masteredLessons().has(this.lesson().id));

  quizScore = computed(() => {
    if (!this.quizSubmitted()) return 0;
    const correctAnswers = this.lesson().quiz.filter(
      (q, i) => this.quizAnswers()[i] === q.answer
    ).length;
    return Math.round((correctAnswers / this.lesson().quiz.length) * 100);
  });

  selectAnswer(questionIndex: number, option: string): void {
    if (this.quizSubmitted()) return;
    this.quizAnswers.update(answers => ({ ...answers, [questionIndex]: option }));
  }

  submitQuiz(): void {
    this.quizSubmitted.set(true);
    if (this.quizScore() === 100 && !this.isMastered()) {
      this.progressService.addStardust(10);
      this.progressService.masterLesson(this.lesson().id);
    }
  }

  resetQuiz(): void {
    this.quizAnswers.set({});
    this.quizSubmitted.set(false);
  }

  async getPracticeSentence(): Promise<void> {
    const topic = this.lesson().grammar.focus;
    this.practiceSentence.set('');
    const sentence = await this.geminiService.generatePracticeSentence(topic);
    this.practiceSentence.set(sentence);
  }

  goBack(): void {
    this.back.emit();
  }
  
  getButtonClasses(questionIndex: number, option: string): string {
    const isSelected = this.quizAnswers()[questionIndex] === option;
    
    if (!this.quizSubmitted()) {
      return isSelected ? 'bg-purple-700 border-purple-400' : 'bg-gray-700 border-gray-600 hover:bg-gray-600';
    }

    const question = this.lesson().quiz[questionIndex];
    const isCorrectAnswer = option === question.answer;

    if (isCorrectAnswer) {
      return 'bg-green-800 border-green-500';
    }
    
    if (isSelected && !isCorrectAnswer) {
      return 'bg-red-800 border-red-500';
    }

    return 'bg-gray-700 border-gray-600 opacity-70';
  }
}
