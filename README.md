# Product Catalog System

## How to Run All Apps

The quickest way to deploy the entire environment is using **Docker Compose**.

### Prerequisites
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.
* [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0) (required only for local development).
* [Node.js]([https://dotnet.microsoft.com/download/dotnet/10.0](https://nodejs.org/en/download/current)) (required only for local development/testing).

### Execution Steps
1.  Open your terminal in the root directory of the repository.
2.  Run via docker:
    ```bash
    docker-compose up -d --build
    ```
3.  Run local backend:
    ```bash
    dotnet run --project ProductCatalog/ProductCatalog.csproj
    ```
4.  Run local frontend:
    ```bash
    cd ProductCatalogUI
    npm install
    npm start
    ```
5.  Test local frontend:
    ```bash
    npm test
    ```
---

## Service Map & Endpoints

| Service | Public URL | Description |
| :--- | :--- | :--- |
| **Angular UI** | `http://localhost:4200` | UI / Web Entry Point |
| **Auth API** | `http://localhost:5074` | Backend API |
