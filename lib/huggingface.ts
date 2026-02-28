/**
 * Hugging Face API helper.
 *
 * This module will expose a function to check the grammar of a sentence
 * written by the user. It sends the sentence to a grammar correction model
 * on Hugging Face and returns the corrected sentence or a confirmation that
 * it is correct. Feedback is shown to the user in Spanish.
 *
 * Usage: checkGrammar(sentence: string) → { isCorrect: boolean, correction?: string }
 */
