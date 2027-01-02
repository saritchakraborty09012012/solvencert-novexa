import type { TestConfig, MockTest, TestAttempt, AnswerRecord, TestResult, WrongQuestion } from './types'
import { supabase } from '@/lib/supabase'

// ---------------------------------------------------------------------------
// Module-level state
// ---------------------------------------------------------------------------

let _currentUserId: string | null = null

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const KEYS = {
  CONFIGS: 'sn_mt_configs',
  CURRENT_TEST: 'sn_mt_current_test',
  CURRENT_ATTEMPT: 'sn_mt_current_attempt',
  RESULTS: 'sn_mt_results',
  WRONG_QUESTIONS: 'sn_mt_wrong_questions',
  AUTOSAVE_PREFIX: 'sn_mt_autosave_',
} as const

const MAX_CONFIGS = 20
const MAX_RESULTS = 50

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function isClient(): boolean {
  return typeof window !== 'undefined'
}

function getStorageItem<T>(key: string, fallback: T): T {
  if (!isClient()) return fallback
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function setStorageItem<T>(key: string, value: T): void {
  if (!isClient()) return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage full or unavailable
  }
}

function removeStorageItem(key: string): void {
  if (!isClient()) return
  try {
    localStorage.removeItem(key)
  } catch {
    // Ignore
  }
}

// ---------------------------------------------------------------------------
// Supabase row mappers
// ---------------------------------------------------------------------------

function mapSupabaseResults(data: any[]): TestResult[] {
  return data.map((row) => ({
    id: row.id,
    testId: row.test_id,
    attemptId: row.attempt_id,
    config: row.config ?? {},
    score: row.score,
    totalMarks: row.total_marks,
    percentage: row.percentage,
    accuracy: row.accuracy,
    correctAnswers: row.correct_answers,
    incorrectAnswers: row.incorrect_answers,
    skippedQuestions: row.skipped_questions,
    timeTaken: row.time_taken,
    timeLimit: row.time_limit,
    questionResults: row.question_results ?? [],
    topicWiseAccuracy: row.topic_wise_accuracy ?? [],
    typeWiseAccuracy: row.type_wise_accuracy ?? [],
    difficultyWisePerformance: row.difficulty_wise_performance ?? [],
    timeAnalysis: row.time_analysis ?? { totalTime: 0, avgTimePerQuestion: 0, fastestQuestion: { id: '', time: 0 }, slowestQuestion: { id: '', time: 0 }, timeManagementRating: '', questionsWithinTime: 0, questionsOverTime: 0 },
    performanceRating: row.performance_rating ?? '',
    strengths: row.strengths ?? [],
    weaknesses: row.weaknesses ?? [],
    recommendations: row.recommendations ?? [],
    submittedAt: row.submitted_at,
  }))
}

function mapSupabaseWrongQuestions(data: any[]): WrongQuestion[] {
  return data.map((row) => ({
    id: row.id,
    questionId: row.id,
    question: row.question_text,
    type: (row.question_type || 'mcq') as WrongQuestion['type'],
    chapter: row.chapter || '',
    subject: row.subject,
    // The wrong_questions table does not store difficulty; keep a sensible
    // default for the UI instead of reading a missing column.
    difficulty: 'moderate',
    correctAnswer: row.correct_answer || '',
    selectedAnswer: row.student_answer || '',
    explanation: row.explanation || '',
    concept: row.related_concept || '',
    timesWrong: row.times_seen ?? 0,
    timesCorrect: row.times_correct ?? 0,
    lastAttempted: row.last_seen_at || row.updated_at || row.created_at || '',
    mastered: Boolean(row.mastered),
  }))
}

// ---------------------------------------------------------------------------
// Auth lifecycle
// ---------------------------------------------------------------------------

export function setStorageUserId(userId: string | null): void {
  _currentUserId = userId
}

export async function loadAllFromSupabase(userId: string): Promise<void> {
  _currentUserId = userId

  try {
    const [resultsRes, wrongRes] = await Promise.all([
      supabase.from('mock_test_results').select('*').eq('user_id', userId),
      supabase.from('wrong_questions').select('*').eq('user_id', userId),
    ])

    if (resultsRes.data && !resultsRes.error) {
      const mapped = mapSupabaseResults(resultsRes.data)
      const local = getStorageItem<TestResult[]>(KEYS.RESULTS, [])
      const merged = [
        ...mapped,
        ...local.filter((r) => !mapped.some((m) => m.id === r.id)),
      ].slice(0, MAX_RESULTS)
      setStorageItem(KEYS.RESULTS, merged)
    }

    if (wrongRes.data && !wrongRes.error) {
      const mapped = mapSupabaseWrongQuestions(wrongRes.data)
      const local = getStorageItem<WrongQuestion[]>(KEYS.WRONG_QUESTIONS, [])
      const merged = [...mapped]
      for (const lq of local) {
        const idx = merged.findIndex((m) => m.question === lq.question)
        if (idx < 0) {
          merged.push(lq)
        } else {
          merged[idx] = {
            ...merged[idx],
            timesWrong: Math.max(merged[idx].timesWrong, lq.timesWrong),
            mastered: merged[idx].mastered || lq.mastered,
          }
        }
      }
      setStorageItem(KEYS.WRONG_QUESTIONS, merged)
    }
  } catch {
    // Supabase unreachable; localStorage cache stays as-is
  }
}

export function clearAllStorageOnLogout(): void {
  _currentUserId = null
  removeStorageItem(KEYS.RESULTS)
  removeStorageItem(KEYS.WRONG_QUESTIONS)
  removeStorageItem(KEYS.CONFIGS)
}

// ---------------------------------------------------------------------------
// Test configs (localStorage only)
// ---------------------------------------------------------------------------

export function saveTestConfig(config: TestConfig): void {
  const configs = getStorageItem<TestConfig[]>(KEYS.CONFIGS, [])
  const key = (c: TestConfig) => `${c.subject}-${c.book}`
  const updated = [config, ...configs.filter((c) => key(c) !== key(config))].slice(0, MAX_CONFIGS)
  setStorageItem(KEYS.CONFIGS, updated)
}

export function getSavedTestConfigs(): TestConfig[] {
  return getStorageItem<TestConfig[]>(KEYS.CONFIGS, [])
}

// ---------------------------------------------------------------------------
// Current test (localStorage only — session)
// ---------------------------------------------------------------------------

export function saveCurrentTest(test: MockTest): void {
  setStorageItem(KEYS.CURRENT_TEST, test)
}

export function getCurrentTest(): MockTest | null {
  return getStorageItem<MockTest | null>(KEYS.CURRENT_TEST, null)
}

export function clearCurrentTest(): void {
  removeStorageItem(KEYS.CURRENT_TEST)
}

export function saveCurrentAttempt(attempt: TestAttempt): void {
  setStorageItem(KEYS.CURRENT_ATTEMPT, attempt)
}

export function getCurrentAttempt(): TestAttempt | null {
  return getStorageItem<TestAttempt | null>(KEYS.CURRENT_ATTEMPT, null)
}

export function clearCurrentAttempt(): void {
  removeStorageItem(KEYS.CURRENT_ATTEMPT)
}

// ---------------------------------------------------------------------------
// Test results (Supabase primary)
// ---------------------------------------------------------------------------

export async function saveTestResult(result: TestResult): Promise<string | null> {
  const results = getStorageItem<TestResult[]>(KEYS.RESULTS, [])
  const updated = [result, ...results.filter((r) => r.id !== result.id)].slice(0, MAX_RESULTS)
  setStorageItem(KEYS.RESULTS, updated)

  if (_currentUserId) {
    try {
      const { error } = await supabase.from('mock_test_results').insert({
        id: result.id || crypto.randomUUID(),
        user_id: _currentUserId,
        test_id: result.testId || '',
        attempt_id: result.attemptId || '',
        config: result.config,
        score: result.score,
        total_marks: result.totalMarks,
        percentage: result.percentage,
        accuracy: result.accuracy,
        correct_answers: result.correctAnswers,
        incorrect_answers: result.incorrectAnswers,
        skipped_questions: result.skippedQuestions,
        time_taken: result.timeTaken,
        time_limit: result.timeLimit,
        question_results: result.questionResults,
        topic_wise_accuracy: result.topicWiseAccuracy,
        type_wise_accuracy: result.typeWiseAccuracy,
        difficulty_wise_performance: result.difficultyWisePerformance,
        time_analysis: result.timeAnalysis,
        performance_rating: result.performanceRating,
        strengths: result.strengths,
        weaknesses: result.weaknesses,
        recommendations: result.recommendations,
        submitted_at: result.submittedAt,
      })
      if (error) {
        console.error('Failed to save mock test result to Supabase:', error.message)
        return error.message
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      console.error('Failed to save mock test result to Supabase:', message)
      return message
    }
  }
  return null
}

export async function getTestResultsAsync(): Promise<TestResult[]> {
  if (_currentUserId) {
    try {
      const { data, error } = await supabase
        .from('mock_test_results')
        .select('*')
        .eq('user_id', _currentUserId)
        .order('submitted_at', { ascending: false })

      if (data && !error) {
        const mapped = mapSupabaseResults(data)
        const local = getStorageItem<TestResult[]>(KEYS.RESULTS, [])
        const merged = [
          ...mapped,
          ...local.filter((r) => !mapped.some((m) => m.id === r.id)),
        ].slice(0, MAX_RESULTS)
        setStorageItem(KEYS.RESULTS, merged)
        return merged
      }
    } catch {
      // Fall through to localStorage
    }
  }
  return getStorageItem<TestResult[]>(KEYS.RESULTS, [])
}

export function getTestResults(): TestResult[] {
  return getStorageItem<TestResult[]>(KEYS.RESULTS, [])
}

export function getTestResult(resultId: string): TestResult | null {
  const results = getStorageItem<TestResult[]>(KEYS.RESULTS, [])
  return results.find((r) => r.id === resultId) ?? null
}

// ---------------------------------------------------------------------------
// Wrong questions (Supabase primary)
// ---------------------------------------------------------------------------

export async function saveWrongQuestions(questions: WrongQuestion[]): Promise<void> {
  const existing = getStorageItem<WrongQuestion[]>(KEYS.WRONG_QUESTIONS, [])

  const merged = [...existing]
  for (const q of questions) {
    const idx = merged.findIndex((e) => e.question === q.question)
    if (idx >= 0) {
      merged[idx] = {
        ...merged[idx],
        timesWrong: merged[idx].timesWrong + 1,
        lastAttempted: q.lastAttempted || new Date().toISOString(),
      }
    } else {
      merged.push({ ...q, timesWrong: q.timesWrong || 1 })
    }
  }

  setStorageItem(KEYS.WRONG_QUESTIONS, merged)

  if (_currentUserId) {
    for (const q of questions) {
      try {
        const now = new Date().toISOString()
        const subject = q.subject || 'General'
        const { data: existingRow } = await supabase
          .from('wrong_questions')
          .select('id, times_seen')
          .eq('user_id', _currentUserId)
          .eq('question_text', q.question)
          .eq('subject', subject)
          .limit(1)
          .maybeSingle()

        if (existingRow) {
          const { error } = await supabase
            .from('wrong_questions')
            .update({
              question_type: q.type,
              chapter: q.chapter || null,
              correct_answer: q.correctAnswer || '',
              student_answer: q.selectedAnswer || '',
              explanation: q.explanation || '',
              related_concept: q.concept || '',
              times_seen: (existingRow.times_seen || 0) + 1,
              times_correct: 0,
              mastered: false,
              last_seen_at: q.lastAttempted || now,
              updated_at: now,
            })
            .eq('id', existingRow.id)
          if (error) console.error('Failed to update wrong question:', error.message)
        } else {
          const { error } = await supabase.from('wrong_questions').insert({
            user_id: _currentUserId,
            question_text: q.question,
            question_type: q.type || 'mcq',
            subject,
            chapter: q.chapter || null,
            correct_answer: q.correctAnswer || '',
            student_answer: q.selectedAnswer || '',
            explanation: q.explanation || '',
            related_concept: q.concept || '',
            times_seen: 1,
            times_correct: 0,
            mastered: false,
            last_seen_at: q.lastAttempted || now,
          })
          if (error) console.error('Failed to insert wrong question:', error.message)
        }
      } catch (err) {
        console.error('Failed to save wrong question:', err)
      }
    }
  }
}

export async function getWrongQuestionsAsync(subject?: string): Promise<WrongQuestion[]> {
  if (_currentUserId) {
    try {
      let query = supabase
        .from('wrong_questions')
        .select('*')
        .eq('user_id', _currentUserId)

      if (subject) {
        query = query.eq('subject', subject)
      }

      const { data, error } = await query

      if (data && !error) {
        const mapped = mapSupabaseWrongQuestions(data)
        const local = getStorageItem<WrongQuestion[]>(KEYS.WRONG_QUESTIONS, [])
        const merged = [...mapped]
        for (const lq of local) {
          const idx = merged.findIndex((m) => m.question === lq.question)
          if (idx < 0) {
            merged.push(lq)
          } else {
            merged[idx] = {
              ...merged[idx],
              timesWrong: Math.max(merged[idx].timesWrong, lq.timesWrong),
              mastered: merged[idx].mastered || lq.mastered,
            }
          }
        }
        setStorageItem(KEYS.WRONG_QUESTIONS, merged)
        return merged
      }
    } catch {
      // Fall through to localStorage
    }
  }
  return getStorageItem<WrongQuestion[]>(KEYS.WRONG_QUESTIONS, [])
}

export function getWrongQuestions(subject?: string): WrongQuestion[] {
  const all = getStorageItem<WrongQuestion[]>(KEYS.WRONG_QUESTIONS, [])
  if (!subject) return all
  return all.filter((q) => q.subject === subject)
}

export function updateWrongQuestion(id: string, updates: Partial<WrongQuestion>): void {
  const all = getStorageItem<WrongQuestion[]>(KEYS.WRONG_QUESTIONS, [])
  const idx = all.findIndex((q) => q.id === id)
  if (idx < 0) return
  all[idx] = { ...all[idx], ...updates }
  setStorageItem(KEYS.WRONG_QUESTIONS, all)

  if (_currentUserId) {
    const payload: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    }
    if (updates.question !== undefined) payload.question_text = updates.question
    if (updates.type !== undefined) payload.question_type = updates.type
    if (updates.chapter !== undefined) payload.chapter = updates.chapter
    if (updates.subject !== undefined) payload.subject = updates.subject
    if (updates.correctAnswer !== undefined) payload.correct_answer = updates.correctAnswer
    if (updates.selectedAnswer !== undefined) payload.student_answer = updates.selectedAnswer
    if (updates.explanation !== undefined) payload.explanation = updates.explanation
    if (updates.concept !== undefined) payload.related_concept = updates.concept
    if (updates.timesWrong !== undefined) payload.times_seen = updates.timesWrong
    if (updates.timesCorrect !== undefined) payload.times_correct = updates.timesCorrect
    if (updates.mastered !== undefined) payload.mastered = updates.mastered
    if (updates.lastAttempted !== undefined) payload.last_seen_at = updates.lastAttempted

    supabase
      .from('wrong_questions')
      .update(payload)
      .eq('id', id)
      .then(({ error }) => {
        if (error) console.error('Failed to update wrong question:', error.message)
      }, () => {})
  }
}

export function getWrongQuestionsForRevision(subject: string, limit = 20): WrongQuestion[] {
  const all = getStorageItem<WrongQuestion[]>(KEYS.WRONG_QUESTIONS, [])
  return all
    .filter((q) => q.subject === subject && !q.mastered)
    .sort((a, b) => (b.timesWrong || 0) - (a.timesWrong || 0))
    .slice(0, limit)
}

// ---------------------------------------------------------------------------
// Autosave (localStorage only)
// ---------------------------------------------------------------------------

export function autosaveProgress(testId: string, answers: AnswerRecord[]): void {
  setStorageItem(KEYS.AUTOSAVE_PREFIX + testId, answers)
}

export function getAutosavedProgress(testId: string): AnswerRecord[] | null {
  return getStorageItem<AnswerRecord[] | null>(KEYS.AUTOSAVE_PREFIX + testId, null)
}

export function clearAutosavedProgress(testId?: string): void {
  if (testId) {
    removeStorageItem(KEYS.AUTOSAVE_PREFIX + testId)
  } else {
    // Clear all autosaves
    Object.keys(localStorage).filter(k => k.startsWith(KEYS.AUTOSAVE_PREFIX)).forEach(k => localStorage.removeItem(k))
  }
}
