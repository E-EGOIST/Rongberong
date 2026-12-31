# Rongberong one-page clothing catalogue

## Run the website
1. Extract the ZIP file.
2. Open the `rongberong-website` folder.
3. Double-click `index.html` to open it in Chrome, Edge, or Firefox.

## Add your real products
Open `products.js` in VS Code or Notepad.
Each product is one object in the `products` array.

- `name`: product name
- `category`: Shirts, T-shirts, Pants, Kurtis, Three-piece, Panjabi, Jeans, Sarees, or another category
- `audience`: Men, Women, or Other
- `price`: price in BDT (enter a number, e.g. 1250)
- `image`: image path, e.g. `images/blue-shirt.jpg`
- `description`: product description
- `sizes`: available sizes
- `colors`: available colours

## Add product photos
1. Create a folder named `images` inside the website folder.
2. Copy your product photos into that folder.
3. In `products.js`, set the matching product's image field, e.g. `image: "images/blue-shirt.jpg"`.

## Important
- The website does not collect or store customer data.
- The call buttons use `+8801707504383`.
- The sample catalogue has placeholder prices (Price coming soon). Replace them with your real prices before publishing.
- The hero banner uses a remote Unsplash image and Google Fonts, so those parts need an internet connection.
- This is a static website. No database or backend is required.
