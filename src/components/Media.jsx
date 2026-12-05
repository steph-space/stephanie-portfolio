import { useState } from 'react'

/**
 * Image with a composed fallback. When a real export exists it is used
 * untouched; if it is missing the slot still reads as a designed surface.
 */
export function Media({
  src,
  alt = '',
  label,
  title,
  accent = '#111111',
  soft = '#f0efec',
  ratio = '4 / 3',
  fit = 'cover',
  position = 'center center',
  className = '',
  children,
  ...rest
}) {
  const [failed, setFailed] = useState(false)
  const showImage = src && !failed

  return (
    <div
      className={`media ${className}`.trim()}
      style={{
        '--media-ratio': ratio,
        '--media-accent': accent,
        '--media-soft': soft,
      }}
      {...rest}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={{ objectFit: fit, objectPosition: position }}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="media__placeholder">
          <div className="media__grid" aria-hidden="true" />
          <span className="media__monogram" aria-hidden="true">
            {title || label || 'Project'}
          </span>
          <div className="media__meta">
            {label ? <span>{label}</span> : null}
            <span className="media__dot" aria-hidden="true" />
            <span>Visual</span>
          </div>
        </div>
      )}
      {children}
    </div>
  )
}

export function PhoneFrame({ src, alt, title, label, accent, soft, fit = 'cover', position = 'center top' }) {
  return (
    <div className="device device--phone">
      <div className="device__notch" aria-hidden="true" />
      <Media
        src={src}
        alt={alt || `${title} ${label || ''} screen`}
        label={label}
        title={title}
        accent={accent}
        soft={soft}
        ratio="390 / 844"
        fit={fit}
        position={position}
        className="device__screen"
      />
    </div>
  )
}

export function LaptopFrame({ src, alt, title, label, accent, soft, fit = 'cover', position = 'center top' }) {
  return (
    <div className="device device--laptop">
      <div className="device__screen-wrap">
        <Media
          src={src}
          alt={alt || `${title} ${label || ''} dashboard`}
          label={label}
          title={title}
          accent={accent}
          soft={soft}
          ratio="16 / 10"
          fit={fit}
          position={position}
          className="device__screen"
        />
      </div>
      <div className="device__base" aria-hidden="true" />
    </div>
  )
}

export function BrowserFrame({ src, alt, title, label, accent, soft, fit = 'cover', position = 'center top', ratio = '16 / 10' }) {
  return (
    <div className="device device--browser">
      <div className="device__bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <em />
      </div>
      <Media
        src={src}
        alt={alt || `${title} ${label || ''}`}
        label={label}
        title={title}
        accent={accent}
        soft={soft}
        ratio={ratio}
        fit={fit}
        position={position}
        className="device__screen"
      />
    </div>
  )
}

export function PlainFrame({ src, alt, title, label, accent, soft, fit = 'contain', position = 'center center', ratio = '16 / 10' }) {
  return (
    <div className="device device--plain">
      <Media
        src={src}
        alt={alt || `${title} ${label || ''}`}
        label={label}
        title={title}
        accent={accent}
        soft={soft}
        ratio={ratio}
        fit={fit}
        position={position}
        className="device__screen"
      />
    </div>
  )
}

export function DeviceFrame({ type, ...props }) {
  if (type === 'phone') return <PhoneFrame {...props} />
  if (type === 'browser') return <BrowserFrame {...props} />
  if (type === 'plain') return <PlainFrame {...props} />
  return <LaptopFrame {...props} />
}
