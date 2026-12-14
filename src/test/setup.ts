import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
  cleanup()
  localStorage.clear()
})

// jsdom lacks matchMedia; default = no reduced motion, desktop width.
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList
}

// jsdom has no media playback or IntersectionObserver.
Object.defineProperty(HTMLMediaElement.prototype, 'play', {
  configurable: true,
  value: function () {
    return Promise.resolve()
  },
})
Object.defineProperty(HTMLMediaElement.prototype, 'pause', { configurable: true, value: function () {} })
if (!('IntersectionObserver' in window)) {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return []
    }
  }
  ;(window as unknown as { IntersectionObserver: unknown }).IntersectionObserver = IO
}

// Run motion animations instantly in tests (exit animations included).
import { MotionGlobalConfig } from 'motion/react'
MotionGlobalConfig.skipAnimations = true
if (!('ResizeObserver' in window)) {
  ;(window as unknown as { ResizeObserver: unknown }).ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
}
