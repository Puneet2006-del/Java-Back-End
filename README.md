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

6. ## Repository Structure

| Project | What it covers |
| --- | --- |
| [JDBC_Code](./JDBC_Code) | Connecting Java applications to a database and executing SQL through JDBC |
| [SpringJDBCDemo](./SpringJDBCDemo) | Database access using Spring JDBC |
| [Hibernate-Demo](./Hibernate-Demo) | Object-relational mapping and database operations with Hibernate |
| [DemoSpring](./DemoSpring) and [demoApp](./demoApp) | Spring and Spring Boot fundamentals |
| [simpleWebApp](./simpleWebApp) | REST CRUD operations backed by an in-memory collection |
| [springDataJPA](./springDataJPA) | Database-backed CRUD using Spring Data JPA |
| [FirstWebApplication](./FirstWebApplication) and [eclipse-workspace](./eclipse-workspace) | Java web application practice with servlets, JSP, and REST services |
| [SpringSecurity](./SpringSecurity) | Spring Security practice |
| [JUnit_FrameWork](./JUnit_FrameWork) | Unit testing practice with JUnit |
| [Maven-Demo-Application](./Maven-Demo-Application) | Maven project structure, dependencies, and builds |

## What This Repository Demonstrates

- Building REST APIs and connecting them to a React frontend.
- Organizing Spring Boot applications into controller, service, and repository layers.
- Working with relational data through JDBC, Hibernate, and Spring Data JPA.
- Uploading and serving product images through REST endpoints.
- Managing Java dependencies with Maven and writing unit tests with JUnit.

## Author

Built and maintained by [Puneet Singh](https://github.com/Puneet2006-del).
