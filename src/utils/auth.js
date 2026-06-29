const REGISTERED_USER_KEY = 'afg_registered_user'
const LOGGED_IN_USER_KEY = 'afg_logged_in_user'
const AUTH_TOKEN_KEY = 'authToken'
const FLASHCARD_SETS_KEY = 'afg_flashcard_sets'
const GENERATED_FLASHCARDS_KEY = 'afg_generated_flashcards'
const AI_GENERATIONS_KEY = 'afg_ai_generations'

function readJSON(key, fallbackValue) {
  const storedValue = localStorage.getItem(key)

  if (!storedValue) {
    return fallbackValue
  }

  try {
    return JSON.parse(storedValue)
  } catch {
    return fallbackValue
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function saveRegisteredUser(user) {
  writeJSON(REGISTERED_USER_KEY, user)
}

export function getRegisteredUser() {
  return readJSON(REGISTERED_USER_KEY, null)
}

export function loginUser(user) {
  localStorage.setItem(AUTH_TOKEN_KEY, 'fake-token')
  writeJSON(LOGGED_IN_USER_KEY, user)
}

export function getLoggedInUser() {
  return readJSON(LOGGED_IN_USER_KEY, null)
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem(AUTH_TOKEN_KEY))
}

export function logoutUser() {
  localStorage.removeItem(AUTH_TOKEN_KEY)
  localStorage.removeItem(LOGGED_IN_USER_KEY)
}

export function getFlashcardSets() {
  return readJSON(FLASHCARD_SETS_KEY, [])
}

export function saveFlashcardSet(flashcardSet) {
  const currentSets = getFlashcardSets()
  const updatedSets = [...currentSets, { id: Date.now(), ...flashcardSet }]
  writeJSON(FLASHCARD_SETS_KEY, updatedSets)
  return updatedSets
}

export function saveGeneratedFlashcards(cards) {
  const currentCards = getGeneratedFlashcards()
  const updatedCards = [...currentCards, ...cards]
  writeJSON(GENERATED_FLASHCARDS_KEY, updatedCards)
  return updatedCards
}

export function getGeneratedFlashcards() {
  return readJSON(GENERATED_FLASHCARDS_KEY, [])
}

export function incrementAiGenerations() {
  const currentValue = Number(localStorage.getItem(AI_GENERATIONS_KEY) || '0')
  const nextValue = currentValue + 1
  localStorage.setItem(AI_GENERATIONS_KEY, String(nextValue))
  return nextValue
}

export function getDashboardStats() {
  return {
    totalFlashcardSets: getFlashcardSets().length,
    totalFlashcards: getGeneratedFlashcards().length,
    aiGenerations: Number(localStorage.getItem(AI_GENERATIONS_KEY) || '0'),
  }
}
