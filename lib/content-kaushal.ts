import type { Chapter } from './content';
import { KAUSHAL_CH1_3_CHAPTERS } from './content-kaushal-ch1-3';
import { KAUSHAL_CH5_6_CHAPTERS } from './content-kaushal-ch5-6';
import { KAUSHAL_CH7_9_CHAPTERS } from './content-kaushal-ch7-9';
import { KAUSHAL_CH10_12_CHAPTERS } from './content-kaushal-ch10-12';

// Kaushal Vikas (Skill Education — Class 9, NCERT 2026 Revised).
// Chapters 1–3: Work with Life Forms (Agriculture, Rooftop Gardening, Precision Farming)
// 5–6: Shaping Materials & Construction | 7 & 9: Apparel & Personal and Lifestyle Services
// 10–12: Healthcare, Tourism & Additional Vocations.
// Chapters 4 and 8 (Additional Vocations) carry no numbered Q&A in the textbook.
// They are listed with a notice instead of invented questions.
// All other answers transcribed from the solution answer banks.
const NO_EXERCISES_NOTICE = {
  text: 'This chapter has no exercises in the book.',
  answer: {
    answerKey: 'This chapter has no exercises in the book, so there are no questions to solve for this chapter.',
    schoolMethod: 'This chapter has no exercises in the book, so there are no questions to solve for this chapter.',
  },
};

const KAUSHAL_CH4_NOTICE: Chapter = {
  id: 'ch04',
  number: 4,
  title: 'Additional Vocations (Work with Life Forms)',
  slug: 'additional-vocations-life-forms',
  code: '0907kv04',
  description: 'Guidelines for five additional vocations involving living organisms and farm work. This chapter has no exercises in the book.',
  exercises: [
    {
      id: 's1',
      title: 'No exercises',
      questions: [
        { id: 'q1', number: '1', isHard: false, ...NO_EXERCISES_NOTICE },
      ],
    },
  ],
};

const KAUSHAL_CH8_NOTICE: Chapter = {
  id: 'ch08',
  number: 8,
  title: 'Additional Vocations (Work with Machines and Materials)',
  slug: 'additional-vocations-machines-materials',
  code: '0907kv08',
  description: 'Guidelines for five additional vocations involving machines, materials and workshop skills. This chapter has no exercises in the book.',
  exercises: [
    {
      id: 's1',
      title: 'No exercises',
      questions: [
        { id: 'q1', number: '1', isHard: false, ...NO_EXERCISES_NOTICE },
      ],
    },
  ],
};

export const KAUSHAL_VIKAS_CHAPTERS: Chapter[] = [
  ...KAUSHAL_CH1_3_CHAPTERS,
  KAUSHAL_CH4_NOTICE,
  ...KAUSHAL_CH5_6_CHAPTERS,
  KAUSHAL_CH7_9_CHAPTERS[0],
  KAUSHAL_CH8_NOTICE,
  ...KAUSHAL_CH7_9_CHAPTERS.slice(1),
  ...KAUSHAL_CH10_12_CHAPTERS,
];