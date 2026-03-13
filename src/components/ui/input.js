import React from 'react'
import { cn } from '../../lib/utils.js'

export const Input = React.forwardRef(function Input(props, ref) {
  const { className, ...rest } = props
  return React.createElement('input', {
    ref,
    className: cn(
      "flex h-11 w-full rounded-xl border border-[var(--border)] bg-transparent px-3 py-2 text-sm placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[var(--focus)]",
      className
    ),
    ...rest
  })
})
