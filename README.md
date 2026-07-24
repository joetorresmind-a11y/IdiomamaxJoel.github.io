# Idiomax

**Sistema de Aprendizaje de Idiomas con Conversaciones Simuladas**

Idiomax es una aplicación web educativa y responsiva para aprender **inglés, francés y alemán**. Cada idioma cuenta con cinco niveles, prácticas de vocabulario, conversaciones situacionales, pronunciación, XP, rachas, metas, logros, historial y diccionario personal.

## 1. Funcionalidades

- Página pública de presentación.
- Registro e inicio de sesión multiusuario.
- Protección del panel: no se puede ingresar sin sesión activa.
- Contraseñas almacenadas como hash SHA-256, no como texto plano.
- Progreso individual por usuario.
- Cinco niveles por idioma.
- Cuestionarios dinámicos con respuestas aleatorias.
- Conversaciones simuladas en:
  - Cafetería.
  - Aeropuerto.
  - Entrevista laboral.
  - Reunión de trabajo.
- Retroalimentación de respuestas correctas e incorrectas.
- Lectura de frases con `SpeechSynthesis`.
- Reconocimiento de pronunciación con `SpeechRecognition` cuando el navegador lo admite.
- XP, racha diaria, meta configurable, logros e historial.
- Gráfico de actividad de los últimos siete días.
- Perfil editable y modo claro/oscuro.
- Diccionario personal con CRUD:
  - Crear.
  - Leer y buscar.
  - Actualizar.
  - Eliminar con confirmación.
- Persistencia completa mediante `LocalStorage`.
- Diseño responsivo para computadora, tableta y celular.

## 2. Estructura del proyecto

```text
idiomax/
├── assets/
│   └── logo.svg
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── auth.js
│   └── storage.js
├── app.html
├── index.html
├── login.html
├── registro.html
├── LICENSE
├── README.md
└── .gitignore
```

## 3. Ejecución local

No requiere instalar dependencias.

1. Descarga o clona el repositorio.
2. Abre `index.html` en un navegador moderno.
3. Crea una cuenta.
4. El sistema abrirá `app.html`.
5. Cierra sesión y crea otra cuenta para comprobar la separación multiusuario.

Para evitar restricciones del navegador con el micrófono, se recomienda ejecutar un servidor local:

```bash
python -m http.server 5500
```

Luego abre `http://localhost:5500`.

## 4. Persistencia y modelo de datos

Idiomax usa las siguientes claves:

- `idiomax_users_v1`: lista de cuentas registradas.
- `idiomax_session_v1`: identificador de la sesión activa.
- `idiomax_user_data_v1_ID`: progreso completo de cada usuario.

Cada perfil conserva:

- Datos del perfil.
- Progreso por idioma.
- XP.
- Lecciones completadas.
- Racha.
- Actividad diaria.
- Logros.
- Diccionario.
- Historial.
- Tema visual.

> `LocalStorage` es adecuado para un prototipo académico sin servidor. En producción se recomienda Firebase Authentication + Firestore, Supabase o un backend propio con sesiones seguras.

## 5. Correspondencia con la rúbrica

### Criterio 1: HTML5 y CSS3 — 20 puntos

- Uso de `header`, `nav`, `main`, `section`, `article`, `aside`, `footer` y formularios semánticos.
- CSS externo y organizado.
- Variables CSS para colores, superficies, bordes y sombras.
- Grid y Flexbox.
- Diseño adaptativo con media queries.
- Etiquetas, foco visible, enlace de salto y atributos ARIA.

### Criterio 2: JavaScript — 25 puntos

- Manipulación dinámica del DOM.
- `addEventListener` en navegación, formularios, opciones, filtros y modales.
- Validaciones y control de errores.
- Creación dinámica de niveles, preguntas, mensajes, estadísticas y logros.
- Algoritmo de similitud para pronunciación.
- Gráfico en Canvas sin bibliotecas externas.
- Flujo completo de conversaciones y lecciones.

### Criterio 3: Persistencia — 20 puntos

- Registro e inicio de sesión multiusuario.
- Persistencia después de recargar.
- Progreso separado por usuario.
- CRUD completo del diccionario.
- Actualización de perfil.
- Historial y actividad diaria.
- Lectura defensiva de datos para evitar errores por JSON inválido.

### Criterio 4: Uso ético y documentación de IA — 15 puntos

Este proyecto utilizó asistencia de IA como herramienta de apoyo para:

- Proponer la arquitectura de archivos.
- Sugerir validaciones.
- Revisar la organización del código.
- Generar una primera versión de contenido educativo.
- Detectar casos límite.

El equipo debe:

1. Leer y comprender cada función.
2. Probar manualmente todos los flujos.
3. Corregir o adaptar el código.
4. Explicar el funcionamiento durante la presentación.
5. No afirmar que un contenido generado automáticamente fue escrito sin asistencia.

#### Indicaciones útiles empleadas

- “Diseña una aplicación de aprendizaje de idiomas con HTML semántico, CSS responsivo y JavaScript sin frameworks.”
- “Implementa registro e inicio de sesión multiusuario usando LocalStorage y hash SHA-256.”
- “Crea un diccionario personal con operaciones CRUD y confirmación antes de eliminar.”
- “Añade conversaciones simuladas con respuestas correctas, incorrectas y explicación.”
- “Documenta la relación entre cada módulo y la rúbrica de evaluación.”

#### Revisión humana realizada

- Se verificó que los formularios no acepten datos vacíos.
- Se comprobó la separación del progreso entre usuarios.
- Se revisaron los textos de inglés, francés y alemán.
- Se añadieron comentarios explicativos en funciones complejas.
- Se documentaron limitaciones técnicas.

### Criterio 5: GitHub y documentación — 10 puntos

Este README incluye:

- Descripción.
- Funcionalidades.
- Estructura.
- Instalación.
- Persistencia.
- Uso de IA.
- Pruebas.
- Despliegue.
- Colaboración.

### Criterio 6: Colaboración e implementación — 10 puntos

Distribución sugerida para dos integrantes:

- **Integrante A:** HTML, CSS, accesibilidad y diseño responsivo.
- **Integrante B:** autenticación, persistencia, lecciones, conversación y CRUD.
- **Ambos:** pruebas, contenido, README, GitHub Pages y presentación.

Ramas sugeridas:

```text
main
develop
feature/auth
feature/courses
feature/conversations
feature/dictionary
feature/responsive-design
```

Ejemplos de commits:

```text
feat: crear registro e inicio de sesión
feat: añadir progreso multiusuario
feat: implementar conversaciones simuladas
feat: implementar diccionario CRUD
style: adaptar interfaz a dispositivos móviles
docs: documentar uso ético de IA
fix: validar campos vacíos y sesiones
```

## 6. Pruebas recomendadas

1. Registrar dos usuarios diferentes.
2. Completar una lección con el primer usuario.
3. Cerrar sesión.
4. Ingresar con el segundo usuario y comprobar que inicia en cero.
5. Agregar, editar, buscar y eliminar una palabra.
6. Recargar la página y verificar que los datos siguen presentes.
7. Completar una conversación.
8. Cambiar la meta diaria y el modo oscuro.
9. Intentar abrir `app.html` sin sesión.
10. Revisar la consola del navegador y confirmar que no existan errores.

## 7. Subir a GitHub

```bash
git init
git add .
git commit -m "feat: publicar primera versión funcional de Idiomax"
git branch -M main
git remote add origin URL_DE_TU_REPOSITORIO
git push -u origin main
```

## 8. Publicar con GitHub Pages

1. Abre el repositorio en GitHub.
2. Entra a **Settings**.
3. Selecciona **Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/root`.
6. Guarda.
7. GitHub mostrará la dirección pública del proyecto.

## 9. Limitaciones conocidas

- Los datos permanecen únicamente en el navegador y dispositivo donde se registró la cuenta.
- Borrar el almacenamiento del navegador elimina las cuentas y el progreso.
- `SpeechRecognition` no está disponible en todos los navegadores.
- El hash local mejora el prototipo, pero no sustituye la seguridad de un backend real.
- La aplicación no necesita internet, salvo para funciones que el navegador pueda procesar mediante servicios de voz.

## 10. Licencia

MIT. Consulta `LICENSE`.
