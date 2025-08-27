'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react'
import {
  Bars3Icon,
  XMarkIcon,
  ServerIcon,
  ShoppingBagIcon,
  UserGroupIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline'
import { ChevronDownIcon } from '@heroicons/react/20/solid'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'Categories', href: '/categories' },
  { name: 'Cart', href: '/cart' },
]

const magentoFeatures = [
  {
    name: 'Magento 2 API',
    href: '/docs/magento-api',
    icon: ServerIcon,
  },
  {
    name: 'Open Source',
    href: '/docs/opensource',
    icon: ArrowPathIcon,
  },
  {
    name: 'Ecommerce Storefront',
    href: '/docs/storefront',
    icon: ShoppingBagIcon,
  },
  {
    name: 'Community',
    href: '/community',
    icon: UserGroupIcon,
  },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-gray-900">
      <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
        <div className="flex lg:flex-1">
          <a href="/" className="-m-1.5 p-1.5 flex items-center gap-2">
            <img
              alt="Magento Next Logo"
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
              className="h-8 w-auto"
            />
            <span className="text-lg font-bold text-white">Magento + Next.js</span>
          </a>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-200"
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon aria-hidden="true" className="size-6" />
          </button>
        </div>
        <div className="hidden lg:flex lg:gap-x-8">
          <div className="relative group">
            <button className="flex items-center gap-x-1 text-sm font-semibold text-white focus:outline-none">
              Platform
              <ChevronDownIcon aria-hidden="true" className="size-5 flex-none text-gray-400" />
            </button>
            <div className="absolute left-0 z-10 mt-2 w-48 rounded-lg bg-white shadow-lg opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity">
              <div className="py-2">
                {magentoFeatures.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <item.icon className="size-4 text-gray-400" aria-hidden="true" />
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-semibold text-white"
            >
              {item.name}
            </a>
          ))}
          <a
            href="/login"
            className="text-sm font-semibold text-white hover:underline"
          >
            Login
          </a>
        </div>
      </nav>
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-900 p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-100/10">
          <div className="flex items-center justify-between">
            <a href="/" className="-m-1.5 p-1.5 flex items-center gap-2">
              <img
                alt="Magento Next Logo"
                src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                className="h-8 w-auto"
              />
              <span className="text-lg font-bold text-white">Magento + Next.js</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-200"
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="mt-6">
            <Disclosure as="div" className="-mx-3">
              <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pr-3.5 pl-3 text-base font-semibold text-white hover:bg-white/5">
                Platform
                <ChevronDownIcon aria-hidden="true" className="size-5 flex-none group-data-open:rotate-180" />
              </DisclosureButton>
              <DisclosurePanel className="mt-2 space-y-2">
                {magentoFeatures.map((item) => (
                  <DisclosureButton
                    key={item.name}
                    as="a"
                    href={item.href}
                    className="block rounded-lg py-2 pr-3 pl-6 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    {item.name}
                  </DisclosureButton>
                ))}
              </DisclosurePanel>
            </Disclosure>
            <div className="mt-4 space-y-1">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-base font-semibold text-white hover:bg-white/5"
                >
                  {item.name}
                </a>
              ))}
              <a
                href="/login"
                className="block rounded-lg px-3 py-2 text-base font-semibold text-white hover:bg-white/5"
              >
                Login
              </a>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}
