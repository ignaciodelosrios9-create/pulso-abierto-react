# Pulso Abierto

**Pulso Abierto** es una aplicación web desarrollada con React y TypeScript que permite consultar en tiempo real las cotizaciones de Bitcoin, Ethereum y Solana mediante la API pública de CoinGecko. Incluye búsqueda y filtrado por moneda, navegación hacia vistas de detalle, gestión global de favoritos con persistencia local y pruebas automatizadas básicas.

## Enlace publicado

- **Aplicación en producción (Vercel):** https://pulso-abierto-react-blue.vercel.app/
- **Repositorio (GitHub):** https://github.com/ignaciodelosrios9-create/pulso-abierto-react

## Tecnologías principales

- **React 19** y **TypeScript**
- **Vite** (entorno de desarrollo y generación de build productivo)
- **React Router** (enrutamiento entre listado y detalle de criptomonedas)
- **Zustand** (estado global de favoritos con middleware `persist` en `localStorage`)
- **Zod** (validación de esquemas de consulta)
- **Fetch API** (capa de servicios encapsulada para consumir CoinGecko)
- **Vitest**, **Testing Library** y **user-event** (pruebas automatizadas)
- **ESLint** (análisis estático de código)

## Variables de entorno

Este proyecto **no requiere variables de entorno** para su instalación ni para su despliegue, ya que consume el endpoint público de precios simples de CoinGecko sin clave privada.

## Instalación y comandos disponibles

1. Clonar el repositorio e instalar las dependencias:

```bash
npm install
```

2. Ejecutar la aplicación en modo desarrollo:

```bash
npm run dev
```

3. Ejecutar las pruebas automatizadas:

```bash
npm run test
```

4. Ejecutar el análisis de código (lint):

```bash
npm run lint
```

5. Generar el build de producción (verificación de tipos + empaquetado en `dist/`):

```bash
npm run build
```

6. Comprobar localmente el build productivo mediante preview:

```bash
npm run preview
```

## Mejora de mantenibilidad realizada

- **Problema identificado:** La lógica de formateo de moneda mediante `new Intl.NumberFormat('es-AR', ...)` se encontraba duplicada en dos componentes distintos (`src/components/CryptoCard.tsx` y `src/pages/CryptoDetailPage.tsx`).
- **Cambio realizado:** Se extrajo el formateo a una función utilitaria tipada y reutilizable en `src/utils/formatCurrency.ts` y se reemplazó la lógica repetida en ambos componentes por llamadas a `formatCurrency`.
- **Verificación sin regresiones:** Luego de la modificación se ejecutaron `npm run lint` (sin errores), `npm run test` (5/5 pruebas aprobadas en 2 archivos), `npm run build` (compilación exitosa) y una comprobación manual en `npm run preview`, verificando que los precios conservaran exactamente el mismo formato y comportamiento tanto en el listado como en la vista de detalle.

## Verificación final

- **Pruebas ejecutadas:** Aprobadas (`npm run test`: 2 archivos de prueba, 5/5 tests exitosos con Vitest y Testing Library).
- **Build generado correctamente:** Sí (`npm run build` sin errores de TypeScript ni de Vite, salida en `dist/`).
- **Preview comprobado:** Sí (`npm run preview` validado en entorno local con carga de datos, navegación, favoritos y sin errores en consola).
- **Despliegue realizado:** Sí, publicado en Vercel en https://pulso-abierto-react-blue.vercel.app/ con soporte para recarga directa en rutas SPA mediante `vercel.json`, comprobado en vista de escritorio y móvil.
- **Fecha de verificación:** 11/12/2026