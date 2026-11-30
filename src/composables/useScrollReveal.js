import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Composable para revelar elementos progressivamente ao entrar na viewport.
 * Respeita `prefers-reduced-motion` e mantém cada item visível após a primeira entrada.
 */
export function useScrollReveal(options = {}) {
  const {
    threshold = 0.2,
    rootMargin = '0px 0px -60px 0px'
  } = options

  const revealed = ref({})
  const prefersReducedMotion = ref(false)
  let observer = null
  const pendingElements = new Map()

  function reveal(id) {
    revealed.value = { ...revealed.value, [id]: true }
  }

  function isRevealed(id) {
    return prefersReducedMotion.value || Boolean(revealed.value[id])
  }

  function observeElement(el, id) {
    if (!el || !id) return
    if (prefersReducedMotion.value) {
      reveal(id)
      return
    }
    el.dataset.revealId = id
    if (observer) {
      observer.observe(el)
    } else {
      pendingElements.set(id, el)
    }
  }

  onMounted(() => {
    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    prefersReducedMotion.value = Boolean(mediaQuery?.matches)

    if (prefersReducedMotion.value) {
      for (const id of pendingElements.keys()) {
        reveal(id)
      }
      pendingElements.clear()
      return
    }

    if (typeof IntersectionObserver === 'undefined') {
      for (const id of pendingElements.keys()) {
        reveal(id)
      }
      pendingElements.clear()
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.revealId
            if (id) reveal(id)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold, rootMargin }
    )

    for (const el of pendingElements.values()) {
      observer.observe(el)
    }
    pendingElements.clear()
  })

  onUnmounted(() => {
    observer?.disconnect()
    observer = null
    pendingElements.clear()
  })

  return {
    isRevealed,
    observeElement
  }
}
