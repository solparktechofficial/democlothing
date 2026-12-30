import { BUSINESS_INFO } from '../data/alieData'

const DAY_INDEX = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
}

function parseTimeToMinutes(timeStr) {
  const match = timeStr.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i)
  if (!match) return 0
  let hours = Number(match[1])
  const minutes = Number(match[2] || 0)
  const meridiem = match[3].toUpperCase()
  if (meridiem === 'PM' && hours !== 12) hours += 12
  if (meridiem === 'AM' && hours === 12) hours = 0
  return hours * 60 + minutes
}

function parseRange(rangeStr) {
  const parts = rangeStr.split(/[–-]/).map((p) => p.trim())
  if (parts.length !== 2) return null
  return {
    openLabel: parts[0],
    closeLabel: parts[1],
    openMin: parseTimeToMinutes(parts[0]),
    closeMin: parseTimeToMinutes(parts[1]),
  }
}

/**
 * Computes real-time Jogeshwari West store pickup readiness
 * strictly from BUSINESS_INFO.hours (no fabricated shipping ETAs).
 */
export function getPickupAvailability(now = new Date()) {
  const todayIdx = now.getDay()
  const nowMinutes = now.getHours() * 60 + now.getMinutes()

  const todayEntry = BUSINESS_INFO.hours.find((h) => DAY_INDEX[h.day] === todayIdx)
  const tomorrowEntry = BUSINESS_INFO.hours.find(
    (h) => DAY_INDEX[h.day] === (todayIdx + 1) % 7
  )

  const todayRange = todayEntry ? parseRange(todayEntry.time) : null
  const tomorrowRange = tomorrowEntry ? parseRange(tomorrowEntry.time) : null

  if (todayRange && nowMinutes >= todayRange.openMin && nowMinutes < todayRange.closeMin) {
    return {
      isOpen: true,
      label: `Ready to try today · Open until ${todayRange.closeLabel}`,
      costLabel: 'Store pickup: ₹0 (Jogeshwari West)',
    }
  }

  if (todayRange && nowMinutes < todayRange.openMin) {
    return {
      isOpen: false,
      label: `Ready today from ${todayRange.openLabel}`,
      costLabel: 'Store pickup: ₹0 (Jogeshwari West)',
    }
  }

  if (tomorrowRange) {
    return {
      isOpen: false,
      label: `Ready tomorrow from ${tomorrowRange.openLabel}`,
      costLabel: 'Store pickup: ₹0 (Jogeshwari West)',
    }
  }

  return {
    isOpen: false,
    label: 'Available during shop hours',
    costLabel: 'Store pickup: ₹0 (Jogeshwari West)',
  }
}
