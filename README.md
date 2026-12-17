# Java-Back-End

This repository documents my hands-on Java backend learning. It brings together practice projects on JDBC, Hibernate, Spring Boot, Spring Data JPA, REST APIs, and testing, along with a full-stack product catalog built with Spring Boot and React.

## Featured Project · SpringCart

[SpringCart](./ecom-proj) is a full-stack product catalog and inventory management app. The Spring Boot backend exposes REST endpoints for managing products, and the React frontend provides a storefront and an inventory management view.

- Browse products, search by keyword, and filter the catalog by category.
- View product details, price, image, and stock availability.
- Add, edit, and delete products through the inventory management view.
- Upload product images using multipart requests.

**Stack:** Java 21, Spring Boot, Spring Data JPA, H2, Maven, React, and Vite.

### Run SpringCart Locally

1. Clone the repository.

   ```powershell
   git clone https://github.com/Puneet2006-del/Java-Back-End.git
   cd Java-Back-End
   ```

2. Open the SpringCart backend in IntelliJ using the `pom.xml` under `ecom-proj`, then run the Spring Boot application on port `8080`.

3. From the repository root, open a separate PowerShell terminal and start the frontend.

   ```powershell
   cd ecom-proj\springcart-react
   npm ci
   npm run dev
   ```

4. Open the URL Vite prints, usually `http://localhost:5173`.

5. SpringCart uses an in-memory H2 database. Restarting the backend reloads the sample data and clears changes made during the previous session.
