# IDEA MAGIX Project 2

A sleek and modern personal portfolio website for **Daisy Murillo**, built with HTML, CSS and JavaScript.  
Includes sections for Hero, About, Projects, Contacts — with responsive design, animations and decorative “blob” backgrounds.

## 🎬 Demo  
https://idea-assign-2.netlify.app/

## ✨ Features  
- Responsive navigation bar with toggle for mobile devices  
- Hero section with large heading, styled span, arrow icon  
- About section with decorative blob background (flipped on the right)  
- Statistic cards (Years of Experience, Projects Completed, Skills)  
- Projects section showcasing multiple project cards  
- Contact section including social icons and a contact form  
- Smooth fade-in loader animation  
- Embedded slider (via Owl Carousel) for the statistic cards  
- Decorative background blobs positioned via CSS pseudo-elements for visual flair  

## 🛠 Tech Stack  
- HTML5 & CSS3  
- JavaScript (vanilla)  
- [Owl Carousel 2](https://owlcarousel2.github.io/OwlCarousel2/) for slider  
- Responsive design (media queries for tablets & mobile)  

## 🚀 Installation  
1. Clone the repository:
   ```bash
   git clone https://github.com/aksyntax/IDEAMAGIX_PROJECT_2.git
   ```
2. Navigate into the folder:
   ```bash
   cd IDEAMAGIX_PROJECT_2
   ```
3. Open `index.html` in your browser or serve the folder with a local development server (e.g., using VS Code Live Server or `python -m http.server`).

## 🧰 Usage  
- Edit content in `index.html` to update your name, bio, and project details.  
- Update `style.css` for color, typography, spacing — your site uses clean modular CSS.  
- Replace images in `images/` folder (logo, hero image, project images, blob shapes) with your own assets.  
- For the slider section, make sure services or stat cards remain inside `.about-card-1.owl-carousel` container.  
- Customize contact form behavior if needed (currently front-end only).

## 📂 Folder Structure  
```
IDEAMAGIX_PROJECT_2/
│
├─ images/             # All image assets: logos, icons, blobs, project images
├─ style.css           # Main stylesheet (layout + responsiveness)
├─ script.js           # Custom JavaScript (loader, navbar toggle, Owl Carousel init)
├─ index.html          # Main HTML document
└─ README.md           # Project description (this file)
```

## 📱 Responsive Behavior  
- Desktop (≥ 1000px): side-by-side hero image & text, About cards in row, decorative blobs on corners  
- Tablet (≤ 992px): hero and about sections stack vertically, fewer cards per row  
- Mobile (≤ 600px): full-width sections, cards stacked, blobs shrunk or repositioned for visibility  

## 🤝 Contributing  
Contributions are welcome!  
Feel free to submit pull requests, open issues for bug reports, or ask for enhancements.  
Please follow the existing code style and ensure responsiveness is maintained.

## 📝 License  
Use this project for personal portfolios, educational purposes, or modification.  
[Specify a license here, e.g., MIT License].

