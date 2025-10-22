# DataFlow AI Landing Page

A modern, high-performance landing page for a data and AI consultancy, featuring:

## 🎨 Features

- **Animated GLSL Shaders** - Custom shader backgrounds in hero and CTA sections
- **Scroll-Triggered Animations** - Smooth entrance animations using Framer Motion
- **Interactive Data Visualizations** - SVG-based charts and graphs with animations
- **3D Effects** - Flip cards, parallax, and floating elements
- **Holographic Design** - Cyberpunk-inspired glassmorphism and gradients
- **Mobile Responsive** - Fully optimized for all screen sizes
- **Performance Optimized** - Lazy loading, dynamic imports, and efficient rendering

## 🏗️ Structure

### Sections
1. **Hero** - Animated shader background with floating particles
2. **Social Proof** - Statistics and trust indicators
3. **Problems** - Client pain points with micro-interactions
4. **Solution** - Before/after transformation flow
5. **Process** - 7-step methodology with scroll animations
6. **Results** - Animated metrics and benefits
7. **Differentiators** - Flip card comparisons
8. **Use Cases** - Interactive carousel with mini-dashboards
9. **Tech Stack** - Floating technology logos with parallax
10. **Final CTA** - Shader background with call-to-action
11. **Footer** - Links and contact information

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D/Shaders**: Three.js + React Three Fiber
- **Charts**: Custom SVG animations
- **Icons**: Lucide React

## 📦 Installation

```bash
npm install
```

## 🏃 Running

Development mode with Turbopack:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Start production server:
```bash
npm start
```

## 🎯 Key Components

### ShaderBackground
Custom GLSL shader with animated noise patterns. Two variants: 'hero' (cyan/purple/pink) and 'cta' (violet/cyan/emerald).

### Scroll Animations
Using `react-intersection-observer` and Framer Motion for performant scroll-triggered animations.

### Interactive Visualizations
- Animated gauges and counters
- Real-time chart rendering
- SVG path animations
- Heatmaps and scatter plots

## 🎨 Design Philosophy

- **Dark Mode First** - Professional cyberpunk aesthetic
- **Data as Art** - Visualizations are not just functional but beautiful
- **Performance** - Smooth 60fps animations
- **Accessibility** - Semantic HTML and ARIA labels
- **Premium Feel** - Holographic effects, glass morphism, and gradients

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ⚡ Performance Optimizations

- Dynamic imports for heavy components (Three.js)
- Lazy loading below the fold
- CSS containment for animations
- Optimized re-renders with React.memo where needed
- Efficient SVG rendering

## 🎭 Customization

### Colors
Edit `tailwind.config.ts` to change the color palette.

### Animations
Adjust animation durations and delays in individual components.

### Content
Update text content in each section component under `components/sections/`.

## 📄 License

MIT
