# Shrinal Boutique demo website

A responsive, front-end boutique website with product search, category filters and a demo shopping bag. It is designed as a beginner-friendly SEO indexing practice project.

## Run it
1. Extract the ZIP.
2. Open `index.html` in a browser. No paid software or server is needed for the local preview.

## Before publishing
1. Replace `YOUR-DOMAIN.example` in `index.html`, `robots.txt` and `sitemap.xml` with your real public website URL.
2. Replace the demo products, prices, contact details and sample artwork with accurate business information and your own product photos.
3. Update the page title and description to match the actual products you sell.
4. Do not claim stock, prices, delivery, policies or contact details that are not true.

## Free publishing
- **GitHub Pages:** create a public repository, upload these files to the repository root, then enable Pages in Settings → Pages → Deploy from a branch.
- **Netlify:** create a free account and deploy the extracted folder using its manual deploy option.

A custom domain may cost money; the free platform subdomain is enough for SEO learning.

## Learn indexing with Google Search Console
1. Publish the site first. Search engines cannot index a local file on your computer.
2. Open Google Search Console and add the published website as a URL-prefix property.
3. Verify ownership using one of the offered methods. For a GitHub Pages or Netlify site, an HTML file or HTML tag method may be easiest if available.
4. Submit `https://YOUR-PUBLISHED-URL/sitemap.xml` in the Sitemaps section.
5. Use URL Inspection for the homepage and select **Request indexing** if the page is eligible.
6. Check Pages/Indexing reports later. Crawling and indexing are not guaranteed or immediate.

## Important SEO notes
- `robots.txt` tells crawlers what they may crawl; it does not guarantee indexing.
- A sitemap helps discovery; it does not guarantee indexing.
- Keep important page content in crawlable HTML. Product names and descriptions here are rendered by JavaScript, so this demo is best for learning. For a real store, consider adding individual HTML product pages or using a platform with server-side rendering.
- The cart is a front-end demo only. It does not process payments, save orders or connect to inventory.
- Use real original images, descriptive alt text, clear product details and useful content. Avoid keyword stuffing.
