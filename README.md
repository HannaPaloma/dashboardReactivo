# -Problemas-decisiones
Diseño de sitio web que contiene el desarrollo de los programas asignados 

# 📝 Registro de Ejercicios - Identificación del Alumno

## 👤 Datos del Alumno
| Campo | Información                      |
|-------|----------------------------------|
| Nombre completo |  Hanna Paloma Holguin  |
| Número de control |  24308051220575      |
| Grupo             |  F                   |
| Grado             |  5°                  |
| Escuela           |  CBTis 122           |
| Especialidad      |  Programacion        |

## 📘 Información del Ejercicio
- Título del ejercicio: Actividad Práctica
- Descripción: : Listas Dinámicas, Formularios Controlados, Validación y Flujo Login → Dashboard

Paso 1: Instalar React Router y configurar rutas
1. En la terminal de tu proyecto Vite, instala react-router:

npm install react-router
2. En src/main.jsx, envuelve dentro de .

3. En src/App.jsx, declara las rutas /, /login, /dashboard y * dentro de .

Paso 2: Construir la Landing Page (src/pages/LandingPage.jsx)
Crea un encabezado (
) con un menú de navegación (
) que incluya el enlace Iniciar Sesión (sin usar etiquetas ).
Define un arreglo de al menos 3 beneficios con id, titulo y descripcion, y renderízalos dinámicamente usando .map() asignando key={item.id}.
Paso 3: Construir el Login con Validación Estática (src/pages/Login.jsx)
Crea los estados controlados con useState para email, password y error.
Vincula cada 
 con su etiqueta , su atributo value y su evento onChange.
En handleSubmit(e), ejecuta e.preventDefault() al inicio y aplica las siguientes validaciones:
Verificar que ningún campo esté vacío usando .trim() === "".
Verificar que el correo incluya el símbolo @.
Comparar contra las credenciales estáticas de demostración: admin@cbtis.mx y contraseña 1234.
Si las credenciales coinciden, redirige automáticamente con navigate("/dashboard"). Si fallan, actualiza el estado error y muéstralo con renderizado condicional: {error &&
{error}

}.
Nota pedagógica: Las credenciales estáticas en el frontend se utilizan únicamente para ejemplificar formularios, validación y navegación en clase. En producción, la autenticación siempre ocurre en el servidor (backend).
Paso 4: Construir el Dashboard Interactivo (src/pages/Dashboard.jsx)
Incluye un botón Cerrar sesión que regrese al usuario a /login usando useNavigate().
Muestra al menos un indicador dinámico (KPI) con el total de tareas registradas (tareas.length).
Implementa un gestor de pendientes que combine:
Un formulario controlado para escribir una nueva tarea.
Validación para impedir agregar tareas vacías.
Actualización inmutable al agregar usando el operador spread: setTareas([...tareas, tareaObjeto]) (prohibido usar .push()).
Botón de eliminar en cada elemento usando .filter().
Paso 5: Pantalla de Error 404 (src/pages/NotFound.jsx)
Crea un componente sencillo para la ruta comodín * que informe que la página no existe e incluya un enlace Volver a la Landing Page.

Pruebas de Verificación (Antes de Entregar)
Menú de la Landing Page: Al hacer clic en "Iniciar Sesión", la URL cambia a /login sin recargar la página.
Validación de errores en Login: Si envías el formulario vacío o con datos incorrectos, aparece el mensaje de error sin recargar el navegador.
Acceso al Dashboard: Al ingresar admin@cbtis.mx y 1234, entras automáticamente a /dashboard.
Lista dinámica en Dashboard: Puedes agregar nuevas tareas, se valida si el campo está vacío, el contador KPI se actualiza y puedes eliminar tareas individualmente.
Cero recargas (SPA): Abre F12 → Network / Red y confirma que index.html no vuelve a descargarse al navegar entre vistas.
Entregable y Criterios de Evaluación (100%)
Formato de entrega: Sube el enlace a tu repositorio de GitHub (o archivo .zip sin la carpeta node_modules) junto con un video corto (30–60 segundos) o capturas demostrando el recorrido completo: / → /login (error y acceso correcto) → /dashboard (agregar y eliminar tareas).

Criterio de Evaluación	Ponderación
1. Configuración de React Router y Landing Page: Rutas configuradas en App.jsx, menú con y lista dinámica de beneficios con .map() y key.	20%
2. Formulario Controlado y Accesibilidad: Uso correcto de useState, value, onChange, e.preventDefault() y etiquetas .	25%
3. Validación de Entradas y Login Estático: Valida campos vacíos, formato de correo, compara credenciales estáticas, muestra errores con && y redirige con useNavigate().	25%
4. Dashboard Interactivo e Inmutabilidad: Agrega tareas con operador spread (...), elimina con .filter(), actualiza el KPI y permite cerrar sesión.	20%
5. Ruta 404 y Evidencia SPA: Incluye vista NotFound y demuestra navegación sin recargas de página.	10%
Total	100%
Actividad Práctica: Listas Dinámicas, Formularios Controlados, Validación y Flujo Login → Dashboard
Flujo a construir: Landing Page (con menú y lista dinámica) → Login (con validación estática) → Dashboard (gestor de tareas)

Modalidad: Práctica en laboratorio | Tiempo estimado: 60–90 minutos | Valor: 100 puntos

Objetivo
Construir una aplicación en React (SPA) que integre Listas Dinámicas (.map() y key), Formularios Controlados (useState, value, onChange, onSubmit), Validación de Entradas y Navegación con React Router ( y useNavigate).

Mapa de Rutas del Proyecto
Ruta (URL)	Archivo / Componente	Funcionalidad Principal
/	src/pages/LandingPage.jsx	Menú superior hacia /login y lista dinámica de beneficios con .map().
/login	src/pages/Login.jsx	Formulario controlado, validación de entradas, credenciales estáticas y redirección con useNavigate().
/dashboard	src/pages/Dashboard.jsx	KPIs dinámicos, botón de cerrar sesión y gestor de tareas (agregar con ... y eliminar con .filter()).
*	src/pages/NotFound.jsx	Pantalla de Error 404 con enlace de regreso a /.
Instrucciones Paso a Paso
Paso 1: Instalar React Router y configurar rutas
1. En la terminal de tu proyecto Vite, instala react-router:

npm install react-router
2. En src/main.jsx, envuelve dentro de .

3. En src/App.jsx, declara las rutas /, /login, /dashboard y * dentro de .

Paso 2: Construir la Landing Page (src/pages/LandingPage.jsx)
Crea un encabezado (
) con un menú de navegación (
) que incluya el enlace Iniciar Sesión (sin usar etiquetas ).
Define un arreglo de al menos 3 beneficios con id, titulo y descripcion, y renderízalos dinámicamente usando .map() asignando key={item.id}.
Paso 3: Construir el Login con Validación Estática (src/pages/Login.jsx)
Crea los estados controlados con useState para email, password y error.
Vincula cada 
 con su etiqueta , su atributo value y su evento onChange.
En handleSubmit(e), ejecuta e.preventDefault() al inicio y aplica las siguientes validaciones:
Verificar que ningún campo esté vacío usando .trim() === "".
Verificar que el correo incluya el símbolo @.
Comparar contra las credenciales estáticas de demostración: admin@cbtis.mx y contraseña 1234.
Si las credenciales coinciden, redirige automáticamente con navigate("/dashboard"). Si fallan, actualiza el estado error y muéstralo con renderizado condicional: {error &&
{error}

}.
Nota pedagógica: Las credenciales estáticas en el frontend se utilizan únicamente para ejemplificar formularios, validación y navegación en clase. En producción, la autenticación siempre ocurre en el servidor (backend).
Paso 4: Construir el Dashboard Interactivo (src/pages/Dashboard.jsx)
Incluye un botón Cerrar sesión que regrese al usuario a /login usando useNavigate().
Muestra al menos un indicador dinámico (KPI) con el total de tareas registradas (tareas.length).
Implementa un gestor de pendientes que combine:
Un formulario controlado para escribir una nueva tarea.
Validación para impedir agregar tareas vacías.
Actualización inmutable al agregar usando el operador spread: setTareas([...tareas, tareaObjeto]) (prohibido usar .push()).
Botón de eliminar en cada elemento usando .filter().
Paso 5: Pantalla de Error 404 (src/pages/NotFound.jsx)
Crea un componente sencillo para la ruta comodín * que informe que la página no existe e incluya un enlace Volver a la Landing Page.

Pruebas de Verificación (Antes de Entregar)
Menú de la Landing Page: Al hacer clic en "Iniciar Sesión", la URL cambia a /login sin recargar la página.
Validación de errores en Login: Si envías el formulario vacío o con datos incorrectos, aparece el mensaje de error sin recargar el navegador.
Acceso al Dashboard: Al ingresar admin@cbtis.mx y 1234, entras automáticamente a /dashboard.
Lista dinámica en Dashboard: Puedes agregar nuevas tareas, se valida si el campo está vacío, el contador KPI se actualiza y puedes eliminar tareas individualmente.
Cero recargas (SPA): Abre F12 → Network / Red y confirma que index.html no vuelve a descargarse al navegar entre vistas.
