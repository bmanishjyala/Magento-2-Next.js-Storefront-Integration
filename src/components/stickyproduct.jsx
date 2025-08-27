import { useEffect, useState } from 'react'
import { CloudArrowUpIcon, LockClosedIcon, ServerIcon } from '@heroicons/react/20/solid'

/**
 * Example: Open Source Next.js + Magento 2 Integration Platform
 * This component demonstrates fetching products from a Magento 2 API
 * and displaying them in a modern, open source Next.js eCommerce store.
 */

const MAGENTO_API_URL = process.env.NEXT_PUBLIC_MAGENTO_API_URL || 'https://demo-magento2.store/rest/V1'

async function fetchMagentoProducts() {
  // Fetches products from Magento 2 REST API
  const res = await fetch(`${MAGENTO_API_URL}/products?searchCriteria[pageSize]=6`, {
    headers: {
      'Content-Type': 'application/json',
    },
    // If you need auth, add Authorization header here
  })
  if (!res.ok) throw new Error('Failed to fetch products from Magento')
  const data = await res.json()
  return data.items || []
}

export default function MagentoProductShowcase() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchMagentoProducts()
      .then(setProducts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="relative isolate overflow-hidden bg-gray-900 px-6 py-24 sm:py-32 lg:overflow-visible lg:px-0">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <svg
          aria-hidden="true"
          className="absolute top-0 left-[max(50%,25rem)] h-256 w-512 -translate-x-1/2 mask-[radial-gradient(64rem_64rem_at_top,white,transparent)] stroke-gray-800"
        >
          <defs>
            <pattern
              x="50%"
              y={-1}
              id="magento-pattern"
              width={200}
              height={200}
              patternUnits="userSpaceOnUse"
            >
              <path d="M100 200V.5M.5 .5H200" fill="none" />
            </pattern>
          </defs>
          <svg x="50%" y={-1} className="overflow-visible fill-gray-800/50">
            <path
              d="M-100.5 0h201v201h-201Z M699.5 0h201v201h-201Z M499.5 400h201v201h-201Z M-300.5 600h201v201h-201Z"
              strokeWidth={0}
            />
          </svg>
          <rect fill="url(#magento-pattern)" width="100%" height="100%" strokeWidth={0} />
        </svg>
      </div>
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-y-10">
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className="lg:max-w-lg">
              <p className="text-base/7 font-semibold text-indigo-400">Open Source Next.js + Magento 2</p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">
                Build Your Modern eCommerce Store
              </h1>
              <p className="mt-6 text-xl/8 text-gray-300">
                This platform integrates Next.js with Magento 2 APIs, enabling you to create blazing fast, customizable, and scalable eCommerce experiences. Fetch products, categories, and more directly from your Magento backend.
              </p>
            </div>
          </div>
        </div>
        <div className="-mt-12 -ml-12 p-12 lg:sticky lg:top-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:overflow-hidden">
          <img
            alt="Magento 2 + Next.js Integration"
            src="https://tailwindcss.com/plus-assets/img/component-images/dark-project-app-screenshot.png"
            className="w-3xl max-w-none rounded-xl bg-gray-800 shadow-xl ring-1 ring-white/10 sm:w-228"
          />
        </div>
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className="max-w-xl text-base/7 text-gray-400 lg:max-w-lg">
              <h2 className="text-2xl font-bold tracking-tight text-white mb-6">Featured Products (Live from Magento 2 API)</h2>
              <div className="mt-12">
                <ul role="list" className="space-y-8 text-gray-400">
                  <li className="flex gap-x-3">
                    <CloudArrowUpIcon aria-hidden="true" className="mt-1 size-5 flex-none text-indigo-400" />
                    <span>
                      <strong className="font-semibold text-white">API-Driven Storefront.</strong> All product data is fetched live from your Magento 2 backend using REST APIs.
                    </span>
                  </li>
                  <li className="flex gap-x-3">
                    <LockClosedIcon aria-hidden="true" className="mt-1 size-5 flex-none text-indigo-400" />
                    <span>
                      <strong className="font-semibold text-white">Open Source & Secure.</strong> Built with Next.js and open standards, deploy anywhere, own your stack.
                    </span>
                  </li>
                  <li className="flex gap-x-3">
                    <ServerIcon aria-hidden="true" className="mt-1 size-5 flex-none text-indigo-400" />
                    <span>
                      <strong className="font-semibold text-white">Magento 2 Integration.</strong> Connect to any Magento 2 instance, on-premise or cloud, and scale your eCommerce business.
                    </span>
                  </li>
                </ul>
              </div>
              <p className="mt-8">
                Ready to build your own open source eCommerce platform? Start by connecting your Next.js frontend to your Magento 2 backend and unlock the power of headless commerce.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
