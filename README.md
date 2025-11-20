# Features Project with Unsplash Images

A beautiful features section that displays relevant free images from Unsplash.com.

## Features

- 🖼️ **Free Unsplash Images**: Automatically loads relevant images from Unsplash for each feature
- 🎨 **Modern Design**: Beautiful gradient background with card-based layout
- 📱 **Responsive**: Works perfectly on desktop, tablet, and mobile devices
- ⚡ **Smooth Animations**: Hover effects and smooth image loading transitions
- 🔄 **Refresh Images**: Double-click any card or use the refresh button to get new images

## How to Use

1. Simply open `index.html` in your web browser
2. The images will automatically load from Unsplash
3. Double-click any feature card to refresh its image
4. Click the "🔄 Refresh Images" button to refresh all images

## Customization

### Using Your Own Unsplash API Key (Optional)

If you want to fetch random images based on keywords, you can:

1. Get a free API key from [Unsplash Developers](https://unsplash.com/developers)
2. Uncomment the API code in `script.js`
3. Replace `YOUR_UNSPLASH_ACCESS_KEY` with your actual key

### Changing Feature Images

Edit the `featureImages` array in `script.js` to change:
- Photo IDs (use any Unsplash photo ID)
- Keywords for each feature
- Image dimensions

## File Structure

```
.
├── index.html      # Main HTML file
├── styles.css      # Styling and animations
├── script.js       # Image loading and interactions
└── README.md       # This file
```

## Browser Support

Works on all modern browsers (Chrome, Firefox, Safari, Edge).

## License

This project uses free images from Unsplash. Make sure to follow [Unsplash's guidelines](https://unsplash.com/license) when using their images.

