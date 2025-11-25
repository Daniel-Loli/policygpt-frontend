# 🖥️ PolicyGPT Enterprise – Frontend (React + Vite)

> **React • Vite • TailwindCSS • Axios • Zustand**

Este repositorio contiene la **interfaz web** de PolicyGPT Enterprise.
Permite subir pólizas, ver el proceso de análisis en tiempo real, mostrar resultados generados por IA y consultar el historial de análisis.

---

## ⚙️ Arquitectura y Funcionalidades

### 📤 Subida de Pólizas
- Componente *drag & drop* con validación PDF.
- Envío directo al Backend Node.js.

### 🌀 Pantalla de Análisis
- Animación de progreso visual.
- Estados de “Extracción → Interpretación → Generación”.

### 📊 Resultado de IA
Presentación limpia en tarjetas:
- Coberturas
- Exclusiones
- Deducibles
- Resumen ejecutivo

### 🕓 Historial de análisis
- Tabla de registros previos.
- Datos consumidos desde el backend.

---

## 🛠️ Stack Tecnológico

- **Core:** React 18 + Vite
- **Estilos:** TailwindCSS
- **HTTP:** Axios
- **Estado Global:** Zustand
- **Routing:** React Router DOM

---

## 📂 Estructura del Proyecto

```bash
policygpt-frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Loader.jsx
│   │   ├── FileDropzone.jsx
│   │   └── ResultCard.jsx
│   ├── pages/
│   │   ├── UploadPage.jsx
│   │   ├── AnalyzePage.jsx
│   │   ├── ResultPage.jsx
│   │   └── HistoryPage.jsx
│   ├── services/
│   │   └── api.js
│   ├── store/
│   │   └── analysisStore.js
│   ├── assets/
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
