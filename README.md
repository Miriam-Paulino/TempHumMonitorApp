# AmbientSense 🌡️💧

**AmbientSense** es un ecosistema de monitoreo ambiental integral que combina **Internet de las Cosas (IoT)** con una aplicación móvil de alto rendimiento. Diseñada para un entorno de desarrollo moderno en 2026, esta solución permite capturar, visualizar y analizar datos de temperatura y humedad de manera local y eficiente.

---

## 🚀 Características Principales

* **Autenticación Segura**: Sistema de acceso mediante Login y Registro para proteger la configuración del usuario.
* **Conectividad BLE**: Escaneo y enlace inalámbrico de baja energía con dispositivos **ESP32 DevKit**.
* **Visualización en Tiempo Real**: Dashboards dinámicos con gráficas de líneas (**Chart.js**) e indicadores radiales de rango.
* **Persistencia con SQLite**: Almacenamiento local de mediciones para consulta de historial sin dependencia de la nube.
* **Análisis Estadístico**: Cálculo instantáneo de valores **Mínimos, Máximos y Promedios** con una interfaz visual optimizada.
* **Navegación Fluida**: Menú lateral tipo hamburguesa para una gestión rápida de todas las secciones de la app.

## 🛠️ Stack Tecnológico

* **Móvil**: [Ionic Framework](https://ionicframework.com/) & [Angular](https://angular.io/) (Arquitectura Standalone).
* **Hardware**: Microcontrolador ESP32 & Sensor DHT11.
* **Firmware**: C++ (Arduino IDE).
* **Base de Datos**: [SQLite](https://capacitorjs.com/docs/apis/sqlite) vía Capacitor Community Plugin.
* **Gráficos**: Chart.js.

---

## 🔧 Configuración e Instalación

### 1. Requisitos Previos
* [Node.js](https://nodejs.org/) instalado.
* [Ionic CLI](https://ionicframework.com/docs/intro/cli): `npm install -g @ionic/cli`.
* [Arduino IDE](https://www.arduino.cc/en/software) para el firmware del sensor.

### 2. Instalación de la Aplicación
Clona este repositorio y accede al directorio del proyecto:

```bash
git clone [https://github.com/TU_USUARIO/AmbientSense.git](https://github.com/TU_USUARIO/AmbientSense.git)
cd AmbientSense
