// Using Unsplash images - fetching relevant free images
// Using direct Unsplash image URLs with specific photo IDs

// Array of relevant Unsplash photo IDs for each feature
// These are curated photos that match each feature category
const featureImages = [
    { 
        id: 'img-1', 
        keywords: 'technology,innovation,digital',
        // Technology/Innovation - using a tech-related photo
        photoId: '1522071820081-58f074710330'
    },
    { 
        id: 'img-2', 
        keywords: 'design,creative,art',
        // Design/Creative - using a design-related photo
        photoId: '1558655146-364adaf1fcc9'
    },
    { 
        id: 'img-3', 
        keywords: 'security,protection,shield',
        // Security - using a security/tech photo
        photoId: '1555949963-ff9fe0c870eb'
    },
    { 
        id: 'img-4', 
        keywords: 'speed,performance,fast',
        // Performance - using a speed/tech photo
        photoId: '1551288049-bebda4e38f71'
    },
    { 
        id: 'img-5', 
        keywords: 'support,team,help',
        // Team/Support - using a team collaboration photo
        photoId: '1522071820081-58f074710330'
    },
    { 
        id: 'img-6', 
        keywords: 'scalability,growth,business',
        // Growth/Scalability - using a business growth photo
        photoId: '1551288049-bebda4e38f71'
    ]
];

// Function to get Unsplash image URL using photo ID
function getUnsplashImageUrl(photoId, width = 400, height = 300) {
    // Using Unsplash's direct image service
    // Format: https://images.unsplash.com/photo-{PHOTO_ID}?w={width}&h={height}&fit=crop
    return `https://images.unsplash.com/photo-${photoId}?w=${width}&h=${height}&fit=crop&auto=format&q=80`;
}

// Alternative method: Using Unsplash Source API (may be deprecated but still works in some cases)
function getUnsplashSourceImage(keywords, width = 400, height = 300) {
    // Format: https://source.unsplash.com/{width}x{height}/?{keywords}
    return `https://source.unsplash.com/${width}x${height}/?${keywords}`;
}

// Update images on page load
document.addEventListener('DOMContentLoaded', function() {
    featureImages.forEach((item, index) => {
        const imgElement = document.getElementById(item.id);
        if (imgElement) {
            // Try using direct photo ID first
            imgElement.src = getUnsplashImageUrl(item.photoId, 400, 300);
            
            // Add smooth loading transition
            imgElement.style.opacity = '0.7';
            imgElement.style.transition = 'opacity 0.5s ease-in-out';
            
            imgElement.onload = function() {
                this.style.opacity = '1';
            };
            
            // Fallback: If direct photo fails, try Unsplash Source API
            imgElement.onerror = function() {
                console.log(`Trying alternative method for ${item.id}...`);
                // Try using Unsplash Source API as fallback
                this.src = getUnsplashSourceImage(item.keywords.split(',')[0], 400, 300);
                
                // If that also fails, use a placeholder
                this.onerror = function() {
                    console.warn(`Could not load image for ${item.id}`);
                    this.src = `https://via.placeholder.com/400x300/667eea/ffffff?text=${encodeURIComponent(item.keywords.split(',')[0])}`;
                };
            };
        }
    });
});

// Function to refresh all images
function refreshImages() {
    featureImages.forEach((item, index) => {
        const imgElement = document.getElementById(item.id);
        if (imgElement) {
            // Add random parameter to get fresh image
            const random = Math.random();
            imgElement.src = getUnsplashImageUrl(item.photoId, 400, 300) + '&sig=' + random;
        }
    });
}

// Add double-click functionality to refresh individual images
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach((card, index) => {
        card.addEventListener('dblclick', function() {
            const imgId = featureImages[index].id;
            const imgElement = document.getElementById(imgId);
            if (imgElement) {
                // Refresh this specific image
                const random = Math.random();
                imgElement.src = getUnsplashImageUrl(featureImages[index].photoId, 400, 300) + '&sig=' + random;
            }
        });
    });
});

// Add a refresh button to the header
document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('header');
    if (header) {
        const refreshBtn = document.createElement('button');
        refreshBtn.textContent = '🔄 Refresh Images';
        refreshBtn.className = 'refresh-btn';
        refreshBtn.onclick = refreshImages;
        header.appendChild(refreshBtn);
    }
});
