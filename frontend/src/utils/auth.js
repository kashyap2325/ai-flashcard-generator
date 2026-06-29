const USERS_KEY = 'afg_users'
const LEGACY_REGISTERED_USER_KEY = 'afg_registered_user'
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
  const users = getUsers()
  const existingIndex = users.findIndex((savedUser) => savedUser.email === user.email)

  if (existingIndex >= 0) {
    users[existingIndex] = user
  } else {
    users.push(user)
  }

  writeJSON(USERS_KEY, users)
  return user
}

export function getRegisteredUser() {
  return getUsers()[0] || null
}

export function getUsers() {
  const users = readJSON(USERS_KEY, [])

  if (users.length > 0) {
    return users
  }

  const legacyUser = readJSON(LEGACY_REGISTERED_USER_KEY, null)
  return legacyUser ? [legacyUser] : []
}

export function getUserByEmail(email) {
  const normalizedEmail = email.trim().toLowerCase()
  return getUsers().find((user) => user.email === normalizedEmail) || null
}

export function registerUser(user) {
  const normalizedEmail = user.email.trim().toLowerCase()
  const users = getUsers()
  const existingUser = users.find((savedUser) => savedUser.email === normalizedEmail)

  if (existingUser) {
    return { ok: false, message: 'An account with this email already exists.' }
  }

  const nextUser = {
    name: user.name.trim(),
    email: normalizedEmail,
    password: user.password,
  }

  users.push(nextUser)
  writeJSON(USERS_KEY, users)
  return { ok: true, user: nextUser }
}

export function updatePasswordByEmail(email, newPassword) {
  const normalizedEmail = email.trim().toLowerCase()
  const users = getUsers()
  const userIndex = users.findIndex((savedUser) => savedUser.email === normalizedEmail)

  if (userIndex === -1) {
    return { ok: false, message: 'No account found for this email.' }
  }

  users[userIndex] = {
    ...users[userIndex],
    password: newPassword,
  }

  writeJSON(USERS_KEY, users)
  return { ok: true }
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
