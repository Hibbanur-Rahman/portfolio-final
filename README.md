# React + Vite

## GitHub activity

The portfolio shows the past year of GitHub contributions, including the daily calendar, total, and streaks. To use GitHub's GraphQL API, set `GITHUB_TOKEN` in `.env.local` for Vite or in the project environment variables on Vercel. Use a token with only public access for the public portfolio. Keep it server-side and omit the `VITE_` prefix. The endpoint uses the public contribution feed when the token is absent or the GraphQL request fails.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript and enable type-aware lint rules. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
