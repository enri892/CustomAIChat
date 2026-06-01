# Frontend de Custom AI Chat

## Estado actual

Esta carpeta contiene la aplicación frontend construida con:

- React + TypeScript
- Vite
- React Router DOM

### Estructura principal

- `package.json` - dependencias y scripts
- `tsconfig.json`, `tsconfig.node.json` - configuración de TypeScript
- `vite.config.ts` - configuración de Vite
- `index.html` - punto de entrada HTML
- `src/main.tsx` - bootstrap de React
- `src/App.tsx` - router principal y layout global
- `src/context/AuthContext.tsx` - estado de autenticación y token
- `src/services/api.ts` - funciones de llamada a la API backend
- `src/types/index.ts` - tipos TypeScript compartidos
- `src/styles/global.css` - estilos globales
- `src/components/NavBar.tsx` - navegación principal
- `src/components/ProtectedRoute.tsx` - rutas protegidas por token
- `src/pages/Home.tsx` - landing page
- `src/pages/Login.tsx` - login de usuario
- `src/pages/Register.tsx` - registro de usuario
- `src/pages/Dashboard.tsx` - listado de IAs disponibles
- `src/pages/CreateAI.tsx` - formulario para crear una nueva IA
- `src/pages/AIChat.tsx` - chat con una IA específica
- `src/pages/NotFound.tsx` - página 404

### Funcionalidad implementada

- Autenticación básica con login y registro
- Guardado de token en `localStorage`
- Listado de IAs desde backend
- Creación de perfiles de IA personalizados
- Chat con IA real usando el endpoint backend
- Rutas protegidas para usuarios autenticados
- Estilos básicos y layout responsivo

### Puertos y ejecución

- Frontend en `http://localhost:4173`
- Se ejecuta con `npm start` o `npm run dev`
- Configuración de backend base desde `VITE_API_URL` en `.env`

## Planes a futuro

1. Añadir edición de IAs existentes
2. Crear página de perfil de usuario
3. Añadir listado de conversaciones previas por IA
4. Implementar valoraciones y comentarios para cada IA
5. Mejorar la experiencia de chat con scroll y estados de envío
6. Añadir validaciones de formularios más robustas
7. Añadir loading states y mensajes de error más claros
8. Implementar temas claros/oscuro
9. Añadir filtros y búsqueda en el dashboard de IAs
10. Optimizar la experiencia móvil y accesibilidad

## Nota

El frontend ya está construido y validado con `npm run build`.
Aún se puede pulir el diseño y el flujo de usuario para mejorar la plataforma.
