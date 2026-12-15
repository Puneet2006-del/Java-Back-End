# SpringCart React

A React and Vite storefront for the supplied Spring Boot backend. Browse the live product catalog, search by keyword, filter by category, and open product details. **Manage inventory** opens the create, edit and delete controls.

## Run locally on Windows

1. Start the Spring Boot app from the backend directory containing `pom.xml`. If it is already running in IntelliJ, keep it running and skip this command.

   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

2. Extract the frontend ZIP. In a separate PowerShell window, open the extracted `springcart-react` directory, where `package.json` is located. Use Node.js 22 or newer.

   ```powershell
   npm ci
   npm run dev
   ```

3. Open the local URL printed by Vite, typically http://localhost:5173.

Vite forwards browser requests under `/api` to `http://localhost:8080` during development and preview. If Spring Boot uses a different port, create `.env.local` in the frontend folder with `SPRINGCART_BACKEND_URL=http://localhost:8081`, then restart Vite. If you deploy the production build separately, configure your web server to proxy `/api` or set `VITE_API_BASE_URL` to the deployed backend's full API base URL before building.

## Backend behavior

- Creating a product requires an image. Editing a product with a stored image lets you keep it. The app resends it because the update endpoint requires an image part.
- Product records with no stored image show a placeholder. Add an image when editing one of those records.
- USD is the default display currency because the backend returns amounts without a currency. To use another currency, set `VITE_CURRENCY=INR` or another ISO 4217 currency code before starting Vite or building. This changes the label, with no amount conversion.
- The supplied backend uses an in-memory H2 database. Changes reset when the backend restarts.
- The backend exposes product endpoints only. The inventory toggle is navigation, and the backend supplies neither authentication nor checkout.

## Production build

```powershell
npm run build
```

The output is in `dist/`.
