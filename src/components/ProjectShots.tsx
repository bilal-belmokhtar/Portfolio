import { useState } from 'react'

interface Props {
  images: { src: string; alt: string }[]
  label: string
}

// Captures d'un projet : un toucher sur l'image passe à la suivante, les points
// permettent d'en choisir une. Pas de glissement horizontal, pour ne pas gêner
// le carrousel des cartes sur mobile.
export default function ProjectShots({ images, label }: Props) {
  const [active, setActive] = useState(0)
  const many = images.length > 1
  const base = import.meta.env.BASE_URL

  return (
    <div className="project-shots">
      <div
        className="project-shots-frame"
        onClick={many ? () => setActive((active + 1) % images.length) : undefined}
      >
        {images.map((img, i) => (
          <img
            key={img.src}
            className={`project-shot${i === active ? ' is-active' : ''}`}
            src={`${base}${img.src}`}
            alt={img.alt}
            aria-hidden={i !== active}
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
      {many && (
        <div className="project-shots-dots">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              className={i === active ? 'is-active' : undefined}
              aria-label={`${label} ${i + 1} / ${images.length}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
