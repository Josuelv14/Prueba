Evaluación Técnica - Angular (Ciclo 5)
👤 Información del Estudiante
Nombre: Josué Valdez

Carrera: Ingeniería en Computación

Asignatura: Programación y Plataformas Web

Docente: Ing. Pablo Torres

 Resumen Técnico del Proyecto
El proyecto se desarrolló bajo una arquitectura de Standalone Components (Angular 18), priorizando la modularidad

1. Arquitectura de Layout Global
Se implementó un Layout Maestro en el componente raíz (AppComponent), donde los componentes HeaderComponent y FooterComponent se mantienen estáticos

2. Gestión de Estado con Angular Signals
Se abandonó el uso de variables tradicionales por Signals (signal, computed) para manejar la reactividad.

Señal de Datos: Almacena el listado de países obtenido de la API
3. Consumo de API y Tipado Estricto
Se creó un CountryService centralizado que utiliza HttpClient para consumir la API de RestCountries.

Instrucciones de Ejecución
Clonar el repositorio: git clone (https://github.com/Josuelv14/Prueba.git)

Instalar dependencias: npm install

Ejecutar el proyecto: ng serve -o

### Evidencias (Capturas de Pantalla)
**Página Principal con Listado:**
![Página Principal](src/assets/Captura%201.png)

**Página de Detalle:**
![Página de Detalle](src/assets/Captura%202.png)

**Caché en LocalStorage:**
![LocalStorage](src/assets/Captura%203.png)

Página Principal con Listado:

Página de Detalle:

Caché en LocalStorage:
(Abre F12 -> Application -> Local Storage y toma la captura donde se vean las llaves item-cache-...)

🔗 Enlaces
Repositorio GitHub: [Enlace a tu repo]