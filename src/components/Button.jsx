const looks = {
  solid: 'bg-shell text-ink hover:bg-sand',
  outline: 'border border-current/40 hover:border-current hover:bg-current/10',
}

export default function Button({ look = 'solid', className = '', ...props }) {
  return (
    <a
      className={`inline-flex min-h-13 items-center justify-center rounded-full px-7 py-3 text-center font-semibold transition-colors duration-300 ${looks[look]} ${className}`}
      {...props}
    />
  )
}
