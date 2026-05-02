# IoT Fleet Monitoring System - SETUP

## Requisitos

- .NET 6+
- Node.js 18+
- npm o yarn

---

## Backend Setup

1. Ir a la carpeta del backend:

cd IoTFleet.API

2. Ejecutar:

dotnet restore
dotnet run


3. El backend estará en:

http://localhost:5113/swagger

---

## Obtener Token JWT

El sistema utiliza JWT manual.

Puedes generar un token desde el backend (JwtService) o usar uno de prueba:

Ejemplo:

Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiYWRtaW4ifQ==.N4dAedeQcqwvYbnX34XkGmCvHrn7fLX7zXgHQB1G44s=

---

## Frontend Setup

1. Ir al frontend:

cd frontend

2. Instalar dependencias:

npm install

3. Ejecutar:

npm run dev

4. Abrir:

http://localhost:5173

---

## Probar API

### Endpoint:

POST /api/sensor

### Headers:

Authorization: Bearer TU_TOKEN
Content-Type: application/json


### Body:

json

{
  "deviceId": 1,
  "fuel": 50,
  "temperature": 30,
  "lat": 4.6097,
  "lng": -74.0817
}

---

## Simulación de Datos (Recomendado)

El frontend incluye un botón **"Simular datos"** que envía datos automáticamente al backend.

Esto permite:

- Ver movimiento en el mapa
- Actualización en tiempo real
- Generación de alertas
- Alimentar gráficos históricos

No es necesario usar herramientas externas como Postman.

## Testing

El proyecto incluye pruebas unitarias para validar lógica crítica del sistema.

### Ejecutar tests

Desde la raíz del proyecto:

dotnet test IoTFleet.sln

### Resultado esperado

Deberías ver:

Passed! - Failed: 0, Passed: X, Skipped: 0

### ¿Qué se está probando?

- Cálculo de autonomía (alertas de combustible)
- Estructura del token JWT

Esto garantiza que las reglas de negocio funcionen correctamente.