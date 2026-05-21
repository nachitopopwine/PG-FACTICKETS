# FacTickets

Sistema de gestión de tickets para eventos.

## Inicio rápido

### Terminal 1 - Backend
`powershell
cd api/backArquitectura
.\mvnw spring-boot:run
`

### Terminal 2 - Frontend
`powershell
cd FacTickets
npm run dev
`

**URLs:** Frontend http://localhost:5173 | Backend http://localhost:8080

## Stack

**Frontend:** React 19, Vite, Tailwind CSS  
**Backend:** Spring Boot 3.5, Java 21, H2 Database

## Roles

- **Cliente:** Busca y compra tickets
- **Propietario:** Registra espacios/locales  
- **Organizador:** Crea y gestiona eventos

http://localhost:5173/test