import React from 'react'
import { cn } from '../../lib/utils.js'

export const Button = React.forwardRef(function Button(props, ref) {
  const {
    className,
    variant = 'solid',
    size = 'default',
    ...rest
  } = props

  const base = "inline-flex items-center justify-center rounded-xl font-medium transition will-change-transform active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]";
  const variants = {
    solid: "bg-black text-white hover:bg-neutral-800 dark:bg-neutral-200 dark:text-black dark:hover:bg-neutral-100",
    outline: "border border-[var(--border)] hover:bg-black/5 dark:hover:bg-white/5",
    ghost: "hover:bg-black/5 dark:hover:bg-white/5",
    link: "underline underline-offset-4 decoration-transparent hover:decoration-current rounded-none px-0",
  }
  const sizes = {
    default: "h-11 px-5",
    icon: "h-11 w-11",
    sm: "h-9 px-4 text-sm",
  }

  return React.createElement(
    'button',
    {
      ref,
      className: cn(base, variants[variant], sizes[size], className),
      ...rest
    },
    rest.children
  )
})
