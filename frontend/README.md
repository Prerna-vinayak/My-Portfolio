# My Portfolio

A modern, responsive portfolio website built with React.js featuring a unique design with smooth animations and gradients.

## Features

- 🎨 Unique and modern UI design
- 📱 Fully responsive layout
- ⚡ Smooth animations and transitions
- 🎯 Easy to customize and make dynamic
- 🌈 Beautiful gradient effects
- 💫 Interactive components

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── About.js
│   │   ├── Skills.js
│   │   ├── Projects.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── data/
│   │   └── portfolioData.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Customization

All portfolio data is stored in `src/data/portfolioData.js`. Simply update this file to customize:

- Personal information
- Skills
- Projects
- Experience
- Education
- Social links

## Making it Dynamic

The portfolio is structured to easily become dynamic in the future:

1. Replace `portfolioData.js` with API calls
2. Add state management (Redux, Context API)
3. Connect to a backend API
4. Add authentication if needed

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Technologies Used

- React 18
- CSS3 (Custom Properties, Animations, Gradients)
- Google Fonts (Poppins, Space Grotesk)

## License

MIT

