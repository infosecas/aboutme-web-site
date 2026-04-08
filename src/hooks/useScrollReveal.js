import { useEffect } from 'react'

const useScrollReveal = (ref, deps = []) => {
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!ref.current) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return

            const items = entry.target.querySelectorAll('.scroll-reveal')
            items.forEach((item, index) => {
              const delay = item.classList.contains('skill-item') ? index * 70 : index * 100
              setTimeout(() => item.classList.add('visible'), delay)
            })

            observer.unobserve(entry.target)
          })
        },
        { threshold: 0.05, rootMargin: '0px 0px -60px 0px' }
      )

      observer.observe(ref.current)
      return () => observer.disconnect()
    }, 150)

    return () => clearTimeout(timeout)
  }, deps)
}

export default useScrollReveal