import { useState } from 'react'
import './imagePlaceHolder.css'

type ImageWithPlaceholderProps = {
  src: string
  alt?: string
  className?: string
  height?: string
  width?: string
  fallbackText?: string
}

// Image component that shows a placeholder while the image is loading
export const ImagePlaceHolder = ({
  src,
  alt = '',
  className,
  height,
  width,
  fallbackText = 'No image available',
}: ImageWithPlaceholderProps) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError] = useState(!src)

  return (
    <section
      className={`image-wrapper ${className ?? ''}`}
      style={{ width: width, height: height }}
    >
      {/* While loading */}
      {!isLoaded && !hasError && <span className="image-placeholder" />}
      {/* Show actual img */}
      {!hasError && src && (
        <img
          src={src}
          alt={alt}
          className={`image ${isLoaded ? 'visible' : 'hidden'}`}
          onLoad={() => setIsLoaded(true)}
        />
      )}
      {/* Fallback */}
      {hasError && <span className="image-fallback">{fallbackText}</span>}
    </section>
  )
}
