# Tarea Semana 5 - CRUD Producto (Angular + .NET Minimal API)

Proyecto ejemplo que implementa CRUD completo para la entidad **Producto** con campos:
- id (int)
- nombre (string)
- descripcion (string)
- precio (decimal)
- stock (int)

## Backend (.NET 8)
- Proyecto: Backend/TareaSemana5Api.csproj
- Ejecuta la solución `TareaSemana5.sln` en Visual Studio.
- Endpoints:
  - GET  /api/productos
  - GET  /api/productos/{id}
  - POST /api/productos
  - PUT  /api/productos/{id}
  - DELETE /api/productos/{id}

> Nota: backend usa almacenamiento en memoria para simplicidad. Los datos se pierden al reiniciar.

## Frontend (Angular 17)
- Carpeta: Frontend
- Ejecutar:
  - `npm install`
  - `npm start`
- Asegúrate de que el backend esté corriendo en `https://localhost:7248` (puedes cambiar la URL en `src/app/product.service.ts`)

## Entrega
El proyecto está empacado en este directorio. Puedes abrir la solución en Visual Studio para lanzar el backend y levantar el frontend con Angular CLI.

