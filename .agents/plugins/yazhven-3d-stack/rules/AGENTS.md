# Yazhven Technologies Portfolio — 3D Web Engine Stack

- **Node.js**: Runs Vite (`:5173`) and Express API (`:4000`) concurrently via `npm run dev`.
- **Google Stitch MCP**: Run `npx @_davideast/stitch-mcp init` once to authenticate with Google Stitch.
- **Spline MCP**: Connects to `https://mcp.spline.design/mcp`. Exported `.splinecode` URLs render inside `src/components/three/SplineSceneView.tsx`.
- **Framer Motion**: Drives scroll progress choreography (`useScroll` + `useSpring`) and `FadeUp` reveals across the portfolio.

