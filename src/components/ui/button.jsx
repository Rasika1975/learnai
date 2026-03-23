import * as React from 'react'

function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

const Button = React.forwardRef(function Button(
  { className = '', type = 'button', ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:pointer-events-none disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
})

export { Button }
