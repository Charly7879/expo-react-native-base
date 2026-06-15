# 🚀 Base Expo React Native

Repositorio inicial listo para proyectos móviles con **Expo** y **React Native**, incluyendo las dependencias básicas para comenzar rápidamente.

**Expo Versión:** 56.0.11

## 📦 Instalación

1. Instalar dependencias

   ```bash
   npm install
   ```

2. Levantar app

   ```bash
   npx expo start
   ```

## ▶️ Scripts disponibles

- `npm start` → Inicia el servidor de desarrollo con Expo.
- `npm run android` → Compila y abre la app en Android.
- `npm run ios` → Compila y abre la app en iOS.
- `npm run web` → Ejecuta la app en navegador.

## 🗂️ Arquitectura

El proyecto se basa en una arquitectura de módulos, separado en capas:

- `src/app/` → Son las secciones de la app
- `src/core/` → Lógica de la app
- `src/presentation/` → Son las themes personalizadas de la app (buttons, labels, etc)

Cada capa tiene su estructura, por ejemplo:

- `presentation/constants/` → Constantes referidos a la plantilla
- `presentation/components/` → Componentes personalizados Ej: (Buttons, Linkview, label, etc)
- `presentation/hooks/` → Hooks referido a la plantilla Ej: (use-theme.ts, use-color-scheme.ts, etc)

## 📂 Estructura del proyecto

.
├── App.js
├── package.json
├── README.md
└── node_modules/

## 📝 Notas

- Este repositorio está pensado como base mínima para iniciar proyectos Expo React Native.
- Se recomienda configurar un formateador (Prettier) y un linter (ESLint) para mantener la calidad del código.

## 🛠️ Dependencias principales

Este proyecto incluye las siguientes librerías base:

- **expo** → Framework para desarrollo multiplataforma.
- **react** → Librería principal de UI.
- **react-native** → Core del entorno móvil.
- **axios** → Cliente HTTP basado en promesas, utilizado para realizar peticiones a APIs de manera sencilla y eficiente.
- **formik** → Librería para la gestión de formularios en React y React Native, que simplifica el manejo de estados, validaciones y envío de datos.
- **nativewind** → Implementación de clases estilo Tailwind CSS para React Native, que permite escribir estilos declarativos y reutilizables de forma rápida.
- **zustand** → Librería ligera para la gestión de estado global en React y React Native, con una API simple y sin boilerplate.
- **@expo/vector-icons** → Conjunto de íconos listos para usar en proyectos Expo, basado en librerías populares como FontAwesome, MaterialIcons, Ionicons, entre otras.
- **expo-secure-store** → API de Expo para almacenar datos de forma segura en el dispositivo, ideal para credenciales, tokens y otra información sensible.

---

### Axios

Cliente HTTP basado en promesas que facilita la comunicación con APIs REST y servicios externos. Permite realizar peticiones GET, POST, PUT y DELETE de manera sencilla, con soporte para interceptores y manejo de errores.

Repositorio
[https://github.com/axios/axios](https://github.com/axios/axios)

---

### Formik

Librería ligera y muy popular para manejar formularios en React y React Native. Simplifica el estado de los inputs, las validaciones y el envío de datos, evitando tener que escribir lógica repetitiva.

Repositorio
[https://github.com/jaredpalmer/formik](https://github.com/jaredpalmer/formik)

---

### Nativewind

Aplicar estilos en React Native usando clases similares a Tailwind CSS.

🔗 Fuente oficial para instalación y configuración
[https://www.nativewind.dev/v5/getting-started/installation](https://www.nativewind.dev/v5/getting-started/installation)

---

### Zustand

Librería ligera para la gestión de estado global en aplicaciones React y React Native. Su API es simple, sin boilerplate, y permite crear stores con funciones puras, manteniendo el rendimiento y la escalabilidad.

🔗 Fuente oficial
[https://zustand.docs.pmnd.rs/learn/getting-started/introduction](https://zustand.docs.pmnd.rs/learn/getting-started/introduction)

---

### Expo Vector Icons

Paquete oficial de Expo que proporciona acceso a una amplia colección de íconos populares para proyectos React Native. Incluye librerías como Ionicons, MaterialIcons, FontAwesome, Feather, entre otras, listas para usar sin configuración adicional.

🔗 Fuente oficial
[https://docs.expo.dev/guides/icons/](https://docs.expo.dev/guides/icons/)

Repositorio
[https://github.com/oblador/react-native-vector-icons](https://github.com/oblador/react-native-vector-icons)

---

### Secure Store

Módulo oficial de Expo que permite guardar datos sensibles de manera segura en el dispositivo, utilizando almacenamiento cifrado provisto por el sistema operativo. Es ideal para credenciales, tokens de autenticación y cualquier información que no debería quedar expuesta.

🔗 Fuente oficial
[https://docs.expo.dev/versions/latest/sdk/securestore/](https://docs.expo.dev/versions/latest/sdk/securestore/)

---

## 👨‍💻 Autor

- Carlos Ceballez
- _Técnico Superior en Programación (UTN)_
- [https://www.linkedin.com/in/carlos-ceballez/](https://www.linkedin.com/in/carlos-ceballez/)
