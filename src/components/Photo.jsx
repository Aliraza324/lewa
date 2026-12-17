const files = import.meta.glob('../assets/photos/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

export default function Photo({ name, alt, sizes, position, className = '' }) {
  const src = (w) => files[`../assets/photos/${name}-${w}.webp`]
  return (
    <img
      src={src(480)}
      srcSet={`${src(480)} 480w, ${src(960)} 960w`}
      sizes={sizes}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={{ objectPosition: position }}
      className={`h-full w-full object-cover ${className}`}
    />
  )
}
