import { COURSES_A } from './data-a.js'
import { COURSES_B } from './data-b.js'
import { COURSES_C } from './data-c.js'
import { COURSES_D } from './data-d.js'

export const CATEGORIES = [
  { name: "Finance & Investing",                    icon: "💹", color: "#43e97b" },
  { name: "Software & B2B SaaS",                    icon: "💼", color: "#6c63ff" },
  { name: "Health, Wellness & Medical",             icon: "⚕️", color: "#ff6584" },
  { name: "Gambling & Gaming",                      icon: "🎰", color: "#ffd700" },
  { name: "Adult & Grey Area",                      icon: "🔞", color: "#ff9f43" },
  { name: "Legal & Professional Services",          icon: "⚖️", color: "#54a0ff" },
  { name: "Real Estate & High-Ticket Services",     icon: "🏠", color: "#5f27cd" },
  { name: "Education & Professional Development",   icon: "🎓", color: "#00d2d3" },
  { name: "Travel & Luxury",                        icon: "✈️", color: "#ff9ff3" },
  { name: "E-commerce & Physical Products",         icon: "🛍️", color: "#ee5a24" },
  { name: "Emerging & Specialist",                  icon: "🚀", color: "#a29bfe" },
]

const raw = [...COURSES_A, ...COURSES_B, ...COURSES_C, ...COURSES_D]

// Deduplicate by id
const seen = new Set()
export const FINAL_COURSES = raw
  .filter(c => { if (seen.has(c.id)) return false; seen.add(c.id); return true })
  .sort((a, b) => a.rank - b.rank)

export function getCourse(id) {
  return FINAL_COURSES.find(c => c.id === id) || null
}

export function getPrevNext(id) {
  const idx = FINAL_COURSES.findIndex(c => c.id === id)
  return {
    prev: idx > 0 ? FINAL_COURSES[idx - 1] : null,
    next: idx < FINAL_COURSES.length - 1 ? FINAL_COURSES[idx + 1] : null,
  }
}
