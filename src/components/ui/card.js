import React from 'react'
import { cn } from '../../lib/utils.js'

export function Card(props) {
  const { className, ...rest } = props
  return React.createElement('div', {
    className: cn(
      'rounded-3xl border bg-white text-neutral-900 shadow-sm dark:bg-black dark:text-neutral-50 dark:border-neutral-800',
      className
    ),
    ...rest
  })
}

export function CardContent(props) {
  const { className, ...rest } = props
  return React.createElement('div', {
    className: cn('p-4', className),
    ...rest
  })
}
