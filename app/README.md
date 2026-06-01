# Backend de Custom AI Chat

## Estado actual

Este backend está construido con:

- FastAPI
- SQLAlchemy
- Pydantic
- JWT para autenticación
- integración con OpenAI
- SQLite / PostgreSQL configurable vía `DATABASE_URL`

### Estructura principal

- `app/main.py` - arranque de FastAPI, CORS y routers
- `app/core/config.py` - carga de variables de entorno
- `app/core/security.py` - hashing, JWT y verificación de tokens
- `app/db/session.py` - conexión y sesión SQLAlchemy
- `app/db/base.py` - base de modelos
- `app/db/models/` - modelos de datos:
  - `user.py`
  - `ai_profile.py`
  - `ai_customization.py`
  - `conversation.py`
  - `rating.py`
- `app/crud/` - operaciones CRUD reutilizables
- `app/api/api_v1/api.py` - enrutamiento central
- `app/api/api_v1/endpoints/` - endpoints REST
  - `auth.py`
  - `users.py`
  - `ais.py`
  - `chat.py`
- `app/services/prompt_builder.py` - construcción de prompts según configuración IA
- `app/services/ai_runner.py` - integración con OpenAI para respuestas
- `app/services/ai_manager.py` - lógica de negocio adicional
- `app/utils/` - utilidades generales

### Funcionalidad implementada

- Registro y login de usuarios
- Autenticación con JWT
- Endpoints de usuario (`/users/me`, `/users/{id}`)
- Creación, listado, lectura y actualización de IAs
- Modelo de IA con personalización almacenada en JSON
- Servicio de chat que consulta la IA por `ai_id`
- Prompt builder para generar el input real al modelo
- Integración inicial con OpenAI usando `OPENAI_API_KEY`

### Puertos y ejecución

- Backend por defecto en `http://localhost:8000`
- Se ejecuta con `uvicorn app.main:app --reload --port 8000`
- Variables de entorno en `.env`

### Variables de entorno importantes

- `DATABASE_URL`
- `SECRET_KEY`
- `ALGORITHM`
- `ACCESS_TOKEN_EXPIRE_MINUTES`
- `OPENAI_API_KEY`
- `OPENAI_MODEL`

## Planes a futuro

1. Agregar endpoint para historial de conversaciones
2. Añadir sistema de valoraciones y comentarios reales
3. Incluir búsqueda, filtros y paginación de IAs
4. Agregar roles y permisos avanzados (admin/moderador)
5. Añadir refresh tokens y seguridad de sesión más robusta
6. Implementar validaciones Pydantic más detalladas
7. Añadir pruebas unitarias e integración completas
8. Agregar migraciones de base de datos con Alembic bien configuradas
9. Mejorar logging y monitoreo
10. Configurar despliegue en producción con Docker / CI

## Nota

El backend ya está preparado para un MVP funcional.
Solo falta completar la API key de OpenAI y los detalles UX/seguridad de producción.
