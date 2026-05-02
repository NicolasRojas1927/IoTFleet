# IoT Fleet Monitoring System - DESIGN

## Descripción General

Este sistema permite el monitoreo en tiempo real de una flota vehicular mediante datos IoT como:

- Ubicación GPS
- Nivel de combustible
- Temperatura

El sistema incluye:
- Backend en .NET
- Frontend en React
- Comunicación en tiempo real con SignalR
- Persistencia en SQLite

---

## Arquitectura

### Backend
- ASP.NET Core Web API
- Entity Framework + SQLite
- SignalR para comunicación en tiempo real
- JWT manual (sin librerías externas)

### Frontend
- React (Vite)
- MapLibre para mapa
- Recharts para gráficos
- localStorage para modo offline

---

## Flujo del Sistema

1. Un dispositivo envía datos a `/api/sensor`
2. El backend:
   - Valida JWT manualmente
   - Guarda datos en base de datos
   - Calcula consumo promedio
   - Calcula autonomía
   - Determina si hay alerta (<1 hora)
3. Se envía evento vía SignalR (`vehicle:update`)
4. El frontend:
   - Actualiza mapa en tiempo real
   - Actualiza gráficos históricos
   - Muestra alertas (solo admin)
   - Guarda datos en localStorage

---

## Autenticación (JWT Manual)

Se implementa JWT sin librerías externas:

- Header y Payload codificados en Base64
- Firma usando HMACSHA256
- Validación manual en middleware

### Decisiones:
- Control total del proceso  
- Menos robusto que librerías estándar  

---

## Tiempo Real

Se utiliza SignalR en lugar de polling:

- Menor latencia  
- Menor consumo de red  
- Actualización instantánea  

Trade-off:
- Mayor complejidad inicial

---

## Cálculo Predictivo

Se calcula autonomía:

autonomía = combustible / consumo_promedio

Donde el consumo se calcula con los últimos registros:

avg = promedio de diferencias de fuel

Alerta:

alert = autonomía < 1 hora

---

## Persistencia

Se utiliza SQLite:

- Ligero  
- Fácil setup  
- Ideal para pruebas técnicas  

---

## Offline Strategy

Se implementa:

- Guardado en `localStorage`
- Recuperación cuando no hay conexión
- Indicador visual "Modo Offline"

Trade-off:
- No hay sincronización avanzada

---

## Roles y Privacidad

- Admin:
  - Ve alertas
  - Ve IDs reales

- Usuario:
  - NO ve alertas
  - Ve IDs enmascarados: DEV-****-54

---

## Decisiones Clave

Decisión - Motivo 

* SignalR - Tiempo real real 
* SQLite - Simplicidad 
* JWT manual - Evaluación técnica 
* MapLibre - Gratis 
* localStorage - Offline simple 

## Seguridad

- Validación manual de JWT en cada request
- Protección de endpoints mediante middleware
- Separación de roles (admin / usuario)

---

## Testing

Se implementan pruebas unitarias para validar la lógica crítica del sistema:

- Cálculo de autonomía y generación de alertas
- Generación y estructura del JWT

Las pruebas se ejecutan con:

dotnet test

Esto permite asegurar la estabilidad del sistema y prevenir errores en cambios futuros.