# Cinematic 3D Portfolio

A cinematic interactive 3D portfolio built with Next.js 14, React Three Fiber, GSAP ScrollTrigger, TailwindCSS, and Three.js postprocessing.

## Design

- **Environment:** Dark forest with volumetric fog, emerald ambient light, soft golden rays, firefly particles, and calm mood.
- **UI:** Glassmorphic holographic panels with emerald glow and gold accents; minimal typography and subtle float/pulse animations.
- **Loading:** Fullscreen arc-reactor style ring with "Initializing Experience"; smooth transition into the 3D scene.
- **Scroll:** Camera moves along the Z-axis with GSAP (power3.out); depth and parallax, no harsh jumps.

## Sections (in 3D space)

1. **Intro** – Floating title panel  
2. **About** – Single glass panel  
3. **Skills** – Glowing orbs (size = proficiency); hover shows label  
4. **Projects** – 4–6 rotating panels; hover glow, click to expand  
5. **Education & Experience** – Floating panels  
6. **Contact** – Console-style panel with links  

## Tech stack

- Next.js 14  
- React Three Fiber (@react-three/fiber, @react-three/drei)  
- GSAP + ScrollTrigger  
- TailwindCSS  
- @react-three/postprocessing  

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- `src/app/` – Next.js app (layout, page, globals)
- `src/components/` – LoadingScreen, scene (MainScene, ScrollCamera, ForestEnvironment, Fireflies, GlassPanel, SceneEffects), sections (Intro, About, Skills, Projects, Education, Contact)
- `src/context/` – ScrollContext for scroll progress
- `src/data/placeholder.ts` – Placeholder copy; replace with your content

## Placeholder data

Edit `src/data/placeholder.ts` to set your intro, about, skills, projects, education, experience, and contact. Links and copy are all configurable there.
