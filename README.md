# 🏠 Interior Design Engine (2D → 3D Visualization)

An interactive interior design application that allows users to draw layouts in 2D and instantly visualize them in 3D.

## Run with Vite

```bash
npm install
npm run dev
```

App default URL: `http://localhost:5173`

## Run with PM2 (development)

```bash
npm install
pm2 start ecosystem.config.cjs
```

To stop:

```bash
pm2 stop interior-app-dev
pm2 delete interior-app-dev
```

## Build

```bash
npm run build
npm run preview
```
