
import { Injectable } from '@angular/core';
import { Lesson } from '../models/content.model';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private lessons: Lesson[] = [
    {
      id: 1,
      title: 'Lesson 1: Preferences',
      planetName: 'Planet Preferex',
      grammar: {
        focus: 'Asking about preferences with "What\'s...?" and "Why?". Answers use adjectives like amazing, boring, easy, difficult.',
        examples: [
          "What's your favorite subject? My favorite subject is history.",
          "Why? Because it's interesting.",
          "My least favorite subject is math, because it's difficult."
        ],
      },
      vocabulary: [
        { term: 'math', definition: 'A school subject about numbers.', example: 'My least favorite subject is math.' },
        { term: 'amazing', definition: 'Wonderful or impressive.', example: 'Science is amazing.' },
        { term: 'boring', definition: 'Not interesting or exciting.', example: 'He thinks history is boring.' }
      ],
      quiz: [
        { question: "What's your ________ subject?", options: ['favorite', 'good', 'boring'], answer: 'favorite' },
        { question: "I like science ________ it's amazing.", options: ['because', 'but', 'so'], answer: 'because' }
      ],
      pronunciation: [
        "What's your favorite subject?",
        "My favorite subject is English, because it's amazing."
      ]
    },
    {
      id: 2,
      title: 'Lesson 2: Simple Past',
      planetName: 'Pastorus Prime',
      grammar: {
        focus: 'Using regular (-ed) and irregular verbs to talk about the past. Asking questions with "What did...?"',
        examples: [
          "He baked some muffins.",
          "They took some photographs.",
          "What did you do yesterday? I watched a film."
        ],
      },
      vocabulary: [
        { term: 'baked', definition: 'Past tense of bake; to cook in an oven.', example: 'He baked some muffins.' },
        { term: 'took', definition: 'Past tense of take; to capture a picture.', example: 'They took some photographs.' },
        { term: 'drank', definition: 'Past tense of drink; to consume a liquid.', example: 'I drank a milkshake.' }
      ],
      quiz: [
        { question: "She ________ computer games yesterday.", options: ['play', 'played', 'plays'], answer: 'played' },
        { question: "What ____ you do last week?", options: ['do', 'did', 'does'], answer: 'did' }
      ],
      pronunciation: [
        "What did you do yesterday?",
        "I went to the museum and looked at beautiful paintings."
      ]
    },
    {
      id: 5,
      title: 'Lesson 5: Giving Advice',
      planetName: 'Advisoria',
      grammar: {
        focus: 'Using "should" + base verb to give advice for problems. Using "If" for conditional advice.',
        examples: [
          "I have a headache. You should drink some water.",
          "If you have a toothache, you should visit a dentist."
        ],
      },
      vocabulary: [
        { term: 'headache', definition: 'A pain in your head.', example: 'I have a headache.' },
        { term: 'dentist', definition: 'A doctor for teeth.', example: 'You should visit a dentist.' },
        { term: 'medicine', definition: 'A substance to treat illness.', example: 'You should take some medicine.' }
      ],
      quiz: [
        { question: "If you have a fever, you ______ get some rest.", options: ['should', 'can', 'are'], answer: 'should' },
        { question: "I have a toothache. I should visit a ______.", options: ['doctor', 'dentist', 'vet'], answer: 'dentist' }
      ],
      pronunciation: [
        "You should drink some water.",
        "If you have a sore throat, you should take some medicine."
      ]
    },
    {
      id: 8,
      title: 'Lesson 8: Countable/Uncountable',
      planetName: 'Quantos',
      grammar: {
        focus: 'Using "How much?" for uncountable nouns (sugar, flour) and "How many?" for countable nouns (eggs, bananas).',
        examples: [
          "How many eggs do you need?",
          "How much sugar do you need?",
          "I need a bag of sugar and a dozen eggs."
        ],
      },
      vocabulary: [
        { term: 'sugar', definition: 'A sweet substance (uncountable).', example: 'How much sugar do you need?' },
        { term: 'eggs', definition: 'Oval items from birds (countable).', example: 'How many eggs do you need?' },
        { term: 'flour', definition: 'A powder for baking (uncountable).', example: 'How much flour do you need?' }
      ],
      quiz: [
        { question: "How _____ bananas do you need?", options: ['much', 'many', 'a'], answer: 'many' },
        { question: "How _____ butter do you need?", options: ['much', 'many', 'an'], answer: 'much' }
      ],
      pronunciation: [
        "How many chocolate bars do you need?",
        "How much jam do you need?"
      ]
    }
  ];

  getLessons(): Lesson[] {
    return this.lessons;
  }
}
