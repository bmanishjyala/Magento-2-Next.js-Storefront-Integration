# Magento 2 + Next.js Storefront Integration

This project demonstrates how to supercharge your Magento 2 storefront using [Next.js](https://nextjs.org), [Tailwind CSS](https://tailwindcss.com), and the Magento 2 REST API. Our goal is to deliver a modern, high-performance, and developer-friendly eCommerce experience by combining the flexibility of headless Magento with the speed and scalability of Next.js.

## 🚀 How We Enhance Magento 2 Storefront Performance

- **Next.js** provides server-side rendering, static site generation, and API routes, resulting in lightning-fast page loads and improved SEO for your Magento 2 store.
- **Tailwind CSS** enables rapid UI development with utility-first classes, ensuring a beautiful and responsive design out of the box.
- **Magento 2 API** integration allows us to fetch live product, category, and order data directly from your Magento backend, keeping your storefront dynamic and up-to-date.

By decoupling the frontend from Magento and leveraging these technologies, we achieve:
- Blazing fast load times and smooth navigation
- Improved SEO and Core Web Vitals
- Easier customization and developer happiness
- Scalable architecture for growing eCommerce needs

## 👨‍💻 Current Developers

I am only working on this project at the moment.

We welcome contributions! Please open issues or pull requests if you'd like to help.

## 🛠️ How to Run This Project Locally

Follow these steps to clone, configure, and run the project on your machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/magento-nextjs-integration.git
   cd magento-nextjs-integration
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Configure your Magento 2 API endpoint:**
   - Create a `.env.local` file in the root directory.
   - Add your Magento 2 API URL:
     ```
     NEXT_PUBLIC_MAGENTO_API_URL=https://your-magento2-domain/rest/V1
     ```
   - If your Magento API requires authentication, add the necessary headers in `src/components/stickyproduct.jsx`.

4. **Start the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

5. **Open your browser:**
   - Visit [http://localhost:3000](http://localhost:3000) to see your Magento 2 storefront powered by Next.js.

6. **Edit and extend:**
   - Modify `src/app/page.js` and other components to customize your storefront.
   - The app supports hot reloading for a smooth developer experience.

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Magento 2 REST API Docs](https://developer.adobe.com/commerce/webapi/rest/)

---

Ready to build the next generation of Magento storefronts? Fork this repo, connect your Magento backend, and start customizing!
