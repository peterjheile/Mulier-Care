'use client'

import { cn } from '@/utilities/ui'
import { Slot } from '@radix-ui/react-slot'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

const buttonVariants = cva(
  `
    relative isolate inline-flex w-fit max-w-full items-center justify-center gap-2
    overflow-hidden rounded-full border-2 border-primary px-6 py-2.5
    text-center text-sm font-medium text-accent
    transition-[transform,box-shadow] duration-300 ease-out-expo
    hover:-translate-y-0.5 hover:shadow-button-hover
    active:translate-y-0 active:scale-[0.97] active:duration-100
    focus-visible:outline-2 focus-visible:outline-offset-4
    focus-visible:outline-white
    disabled:pointer-events-none disabled:opacity-50
    motion-reduce:transition-none motion-reduce:transform-none
    [&_svg]:shrink-0
  `,
  {
    variants: {
      variant: {
        default: 'bg-primary',
        // Fill sweeps in from the left on hover (transform only)
        outline: `
          bg-transparent
          before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0
          before:bg-primary before:transition-transform before:duration-300 before:ease-out-expo
          hover:before:scale-x-100
          motion-reduce:before:transition-none
        `,
      },
      size: {
        default: 'min-h-11',
        lg: 'min-h-12 min-w-56 px-8 text-base lg:min-h-14 lg:min-w-72 lg:text-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button: React.FC<ButtonProps> = ({ asChild = false, className, size, variant, ...props }) => {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }