'use client'

import React, { useState } from 'react'
import {
  MoreVertical
  , ShoppingCart, X
} from 'lucide-react'
import { navbarData } from '@/lib/data'
import Link from 'next/link'
import { useCart } from '@/hooks/use-cart'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import Image from 'next/image'


type Props = {
  products: any[]
}

const ProductGrid = (props: Props) => {
  const [toggle, setToggle] = React.useState(false)
  const { isOpen, setIsOpen, items: cartItems } = useCart()
  return (
    <div className='min-h-screen bg-white'>
      <header className="sticky top-0 z-10 bg-white">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <button
            className="p-2"
            onClick={() => setToggle(!toggle)}
          >
            {toggle ? (
              <X className="h-6 w-6 font-bold" />
            ) : (
              <MoreVertical className="h-6 w-6 font-bold" />
            )}
            <span className="sr-only">Menu</span>
          </button>

          {toggle && (
            <div className="w-full flex gap-x-10 items-center justify-center">
              {navbarData.map((item) => (
                <Link href={item.link} key={item.idx} className="text-lg font-medium text-primary">
                  {item.title}
                </Link>
              ))}
            </div>
          )}
          <Sheet
            open={isOpen}
            onOpenChange={setIsOpen}
          >
            <SheetTrigger asChild>
              <button className="text-lg font-medium flex items-center gap-2">
                <span > Cart</span>
                {cartItems.length > 0 && (
                  <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-medium text-white bg-black rounded-full">
                    {cartItems.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Your Cart</SheetTitle>
              </SheetHeader>
              {cartItems.length === 0 ? (<div className='flex flex-col items-center justify-center h-[50vh]'>
                <ShoppingCart className='h-12 w-12 text-gray-300 mb-4' />
                <p className='mt-4 text-gray-500'>Your cart is empty</p>
              </div>
              ) : (<div className='flex flex-col h-full'>
                <div className='flex-1 overflow-auto py-6'>
                  <ul className='space-y-4'>
                    {cartItems.map((item) => (
                      <li key={item.id}
                        className='flex items-center space-x-4 px-4'>
                        <div className='h-24 w-24 shrink-0 over overflow-hidden rounded-md border'>
                          <Image src={item.images[0]?.src  || '/placeholder.svg'} 
                          alt={item.name} 
                          width={96}
                          height={96}
                          className='w-full h-full object-contain p-2' />
                        </div>
                        <div>
                          
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
              )
              }
            </SheetContent>
          </Sheet>
        </div>
      </header >
    </div >
  )
}

export default ProductGrid