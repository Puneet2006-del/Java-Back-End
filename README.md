# Java-Back-End

This repository documents my hands-on Java backend learning. It brings together practice projects on JDBC, Hibernate, Spring Boot, Spring Data JPA, REST APIs, and testing. It also covers MongoDB Atlas Search, OpenAPI, Spring Security with JWT and OAuth 2.0, and application logging with Apache Log4j 2. My two full-stack projects are Employment Hub and SpringCart.

## Featured Projects

### Employment Hub · Job Listing App

[Employment Hub](./Job-Listing) is a full-stack job board built with Spring Boot, MongoDB, and React. Users can browse listings, search by job title, description, or skill, and publish a listing with experience requirements and a technology stack.

**Stack** · Java 21, Spring Boot, Spring Data MongoDB, MongoDB Atlas Search, Springdoc OpenAPI, Maven, React, and Vite.

| API route | What it does |
| --- | --- |
| `GET /posts` | Browse all job listings |
| `GET /posts/{text}` | Search listings using MongoDB Atlas Search |
| `POST /post` | Publish a job listing |

#### Run Employment Hub locally

1. Open [the backend Maven project](./Job-Listing/Job-Listing/pom.xml) with Java 21. Configure the MongoDB connection locally for the `Job-Portal-DataBase` database and start Spring Boot on port `8080`. The backend search uses an Atlas Search index named `default` on the `Database-For-The-Jobs` collection.
2. From the repository root, start the frontend in a separate terminal with Node.js 22 or newer.

   ```powershell
   cd Job-Listing\employment-hub-frontend
   npm ci
   npm run dev
   ```

3. Open the URL Vite prints, usually `http://localhost:5173`. For proxy and deployment settings, see the [Employment Hub frontend guide](./Job-Listing/employment-hub-frontend/README.md).

### SpringCart

[SpringCart](./ecom-proj) is a full-stack product catalog and inventory management app. The Spring Boot backend exposes REST endpoints for managing products, and the React frontend provides a storefront and an inventory management view.

- Browse products, search by keyword, and filter the catalog by category.
- View product details, price, image, and stock availability.
- Add, edit, and delete products through the inventory management view.
- Upload product images using multipart requests.

**Stack** · Java 21, Spring Boot, Spring Data JPA, H2, Maven, React, and Vite.

#### Run SpringCart locally

1. Clone the repository.

   ```powershell
   git clone https://github.com/Puneet2006-del/Java-Back-End.git
   cd Java-Back-End
   ```

2. Open the SpringCart backend in IntelliJ using [the backend Maven project](./ecom-proj/ecom-proj/pom.xml), then run the Spring Boot application on port `8080`.

3. From the repository root, open a separate PowerShell terminal and start the frontend.

   ```powershell
   cd ecom-proj\springcart-react\springcart-react
   npm ci
   npm run dev
   ```

4. Open the URL Vite prints, usually `http://localhost:5173`.

SpringCart uses an in-memory H2 database. Restarting the backend reloads the sample data and clears changes made during the previous session.

## Repository Structure

| Project | What it covers |
| --- | --- |
| [JDBC_Code](./JDBC_Code) | Connecting Java applications to a database and executing SQL through JDBC |
| [SpringJDBCDemo](./SpringJDBCDemo) | Database access using Spring JDBC |
| [Hibernate-Demo](./Hibernate-Demo) | Object-relational mapping and database operations with Hibernate |
| [DemoSpring](./DemoSpring) and [demoApp](./demoApp) | Spring and Spring Boot fundamentals |
| [simpleWebApp](./simpleWebApp) | REST CRUD operations backed by an in-memory collection |
| [springDataJPA](./springDataJPA) | Database-backed CRUD using Spring Data JPA |
| [FirstWebApplication](./FirstWebApplication) and [eclipse-workspace](./eclipse-workspace) | Java web application practice with servlets, JSP, and REST services |
| [SpringSecurity](./SpringSecurity/SpringSecurity) | JWT-based authentication with Spring Security, Spring Data JPA, and MySQL |
| [SpringOauth2](./SpringOauth2/SpringOauth2) | OAuth 2.0 login using Spring Security's OAuth2 client |
| [Log4J](./Log4J) | Java application logging with Apache Log4j 2 |
| [JUnit_FrameWork](./JUnit_FrameWork) | Unit testing practice with JUnit |
| [Maven-Demo-Application](./Maven-Demo-Application) | Maven project structure, dependencies, and builds |

## What This Repository Demonstrates

- Building REST APIs and connecting them to a React frontend.
- Organizing Spring Boot applications into controller, service, and repository layers.
- Working with relational data through JDBC, Hibernate, and Spring Data JPA.
- Uploading and serving product images through REST endpoints.
- Storing job listings with Spring Data MongoDB, searching them with Atlas Search, and documenting the API with Springdoc OpenAPI.
- Practicing JWT authentication, OAuth 2.0 login, and application logging.
- Managing Java dependencies with Maven and writing unit tests with JUnit.

## Author

Built and maintained by [Puneet Singh](https://github.com/Puneet2006-del).
