const posts = [
  {
    id: 1,
    title: 'Supercharge Your Magento 2 Storefront with Next.js',
    href: '#',
    description:
      'Discover how integrating Next.js with Magento 2 enables lightning-fast page loads, server-side rendering, and improved SEO for your eCommerce storefront. Next.js optimizes asset delivery and leverages caching, making your Magento store more performant and scalable.',
    date: 'Apr 10, 2024',
    datetime: '2024-04-10',
    category: { title: 'Performance', href: '#' },
    author: {
      name: 'Magento Dev Team',
      role: 'Magento + Next.js Experts',
      href: '#',
      imageUrl:
        'https://avatars.githubusercontent.com/u/859902?s=200&v=4',
    },
  },
  {
    id: 2,
    title: 'How Next.js Enhances Magento 2 SEO & User Experience',
    href: '#',
    description:
      'Learn how Next.js brings server-side rendering and static site generation to Magento 2, resulting in better SEO, faster time-to-interactive, and a seamless user experience across devices. Delight your customers and boost your search rankings.',
    date: 'Apr 3, 2024',
    datetime: '2024-04-03',
    category: { title: 'SEO', href: '#' },
    author: {
      name: 'Open Source Community',
      role: 'Next.js Contributors',
      href: '#',
      imageUrl:
        'https://avatars.githubusercontent.com/u/9950313?s=200&v=4',
    },
  },
  {
    id: 3,
    title: 'Optimizing Magento 2 APIs for Next.js Frontends',
    href: '#',
    description:
      'Explore best practices for connecting your Magento 2 backend to a Next.js frontend. Learn about API optimization, caching strategies, and how to deliver dynamic product data to users instantly, reducing load on your Magento server.',
    date: 'Mar 27, 2024',
    datetime: '2024-03-27',
    category: { title: 'API Optimization', href: '#' },
    author: {
      name: 'Headless Commerce Team',
      role: 'API & Performance Specialists',
      href: '#',
      imageUrl:
        'https://avatars.githubusercontent.com/u/44036562?s=200&v=4',
    },
  },
]

export default function Footer() {
  return (
    <div className="bg-gray-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">
            Magento 2 + Next.js: Performance Insights
          </h2>
          <p className="mt-2 text-lg/8 text-gray-300">
            Explore how Next.js optimizes your Magento 2 storefront for speed, SEO, and scalability.
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-700 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="flex max-w-xl flex-col items-start justify-between">
              <div className="flex items-center gap-x-4 text-xs">
                <time dateTime={post.datetime} className="text-gray-400">
                  {post.date}
                </time>
                <a
                  href={post.category.href}
                  className="relative z-10 rounded-full bg-gray-800/60 px-3 py-1.5 font-medium text-gray-300 hover:bg-gray-800"
                >
                  {post.category.title}
                </a>
              </div>
              <div className="group relative grow">
                <h3 className="mt-3 text-lg/6 font-semibold text-white group-hover:text-gray-300">
                  <a href={post.href}>
                    <span className="absolute inset-0" />
                    {post.title}
                  </a>
                </h3>
                <p className="mt-5 line-clamp-3 text-sm/6 text-gray-400">{post.description}</p>
              </div>
              <div className="relative mt-8 flex items-center gap-x-4 justify-self-end">
                <img alt="" src={post.author.imageUrl} className="size-10 rounded-full bg-gray-800" />
                <div className="text-sm/6">
                  <p className="font-semibold text-white">
                    <a href={post.author.href}>
                      <span className="absolute inset-0" />
                      {post.author.name}
                    </a>
                  </p>
                  <p className="text-gray-400">{post.author.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
