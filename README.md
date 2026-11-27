# Tamil Beauty Makeup

A four-page, responsive storefront built with HTML, CSS and vanilla JavaScript. No build step or framework is required.

## Run locally

- Open `index.html` directly in a modern browser, or
- Open a terminal in this folder and run `python -m http.server 8000`, then visit `http://localhost:8000`.

## Add the original logo

The site reserves `images/tamil-beauty-logo.png` for your original brand logo. When you upload it, set each `.brand-logo` image's `src` to `images/tamil-beauty-logo.png` and remove its `hidden` attribute. Until then, the image slot stays hidden and the brand name remains as text; no replacement logo is drawn.

## Edit products, services and prices

Open `script.js`:

- `fancyProducts` contains fancy-store sample items.
- `beautyProducts` contains jewellery and beauty product samples.
- `makeupServices` contains the separate service menu and sample prices.

Edit each name, price, description, category or image path in its array. To add an image, put it in `images/` and set that product's `image` value, for example `images/new-earrings.jpg`. Remote sample photos are used for the initial catalogue; failed product images get a local, generated fallback illustration.

## WhatsApp setup

Set `WHATSAPP_NUMBER` in `script.js` to the business number, including the country code and digits only (example format: `91` followed by the number). The current `91XXXXXXXXXX` is a placeholder and cannot receive orders. Product and service enquiries include the selected name and displayed price.

## Publish with GitHub and Vercel

1. Push the contents of this folder to a GitHub repository.
2. In Vercel, import the repository and keep the framework preset as **Other**.
3. Leave the build command and output directory blank and deploy from the repository root.
4. Add the logo, update the WhatsApp number and sample content, then push changes to redeploy.

The site uses Google Fonts and remote sample photography, so those images and fonts need an internet connection. Replace the sample image URLs with your own local product photos when ready.
