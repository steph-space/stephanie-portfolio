import { useEffect, useRef, useState } from 'react'

/** Reveals children on scroll. Falls back to visible when IO is unavailable. */
export default function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  delay = 0,
  ...rest
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window),
  )

  useEffect(() => {
    if (visible) return
    const node = ref.current
    if (!node) return

    let observer = null
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisible(true)
              observer.disconnect()
            }
          })
        },
        { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
      )
      observer.observe(node)
    }

    // Safety net for instant jumps (anchors, browser find, restored scroll).
    const onScroll = () => {
      const rect = node.getBoundingClientRect()
      if (rect.top < window.innerHeight - 24) setVisible(true)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (observer) observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [visible])

  return (
    <Tag
      ref={ref}
      className={`reveal${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}
