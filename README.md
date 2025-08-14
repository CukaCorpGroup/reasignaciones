# Pantalla para Mikel - Sistema de Traspasos

## Descripción

Esta aplicación web replica la funcionalidad de la pantalla de Excel mostrada en la imagen, proporcionando una interfaz moderna y responsive para la gestión de traspasos de proformas a pedidos y asignación bajo stock.

## Características

### 🎯 **Diseño de Dos Segmentos**

#### **Primer Segmento: Consulta por Material/Orden**
- **Criterios de búsqueda:**
  - Consultar por Material
  - Consultar por Descripción de Material
  - Consultar por Orden de Fabricación (campo activo por defecto)
  - Consultar por Proforma
  - Consultar por Lote Secundario

- **Tabla de resultados con columnas:**
  - Fecha de Producción
  - N°Proforma/N° Pedido/N°Orden de Stock
  - Material
  - Orden de Producción
  - Descripción
  - Lote Primario
  - Lote Secundario
  - UMB (Unidad de Medida Base)
  - Total Mbz Task
  - SAP (Libre Utilización, Bloqueado, Total SAP)

#### **Segundo Segmento: Consulta por N° de Pedido**
- **Criterios de búsqueda:**
  - N° de Pedido

- **Tabla de resultados con columnas:**
  - N° Pedido
  - Posición
  - N° Proforma Cliente
  - Material
  - Descripción
  - País Desti
  - Cantidad Pedid
  - UMB

### 🚀 **Funcionalidades Principales**

1. **Búsqueda Inteligente**
   - Búsqueda en tiempo real en ambos segmentos
   - Filtrado por múltiples criterios
   - Búsqueda principal en el header

2. **Navegación**
   - Pestañas de menú (Archivo, Inicio, Datos, Revisar)
   - Navegación entre modos (Traspaso de Proforma a Pedido, Asignación bajo Stock)

3. **Exportación de Datos**
   - Exportación a CSV de ambos segmentos
   - Botón de exportación en el header

4. **Interfaz Responsive**
   - Diseño adaptativo para diferentes tamaños de pantalla
   - Scroll horizontal en tablas para dispositivos móviles

## 🛠️ **Tecnologías Utilizadas**

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con Flexbox y Grid
- **JavaScript ES6+**: Funcionalidad interactiva
- **Font Awesome**: Iconos profesionales
- **Responsive Design**: Adaptable a todos los dispositivos

## 📁 **Estructura de Archivos**

```
Traspasos/
├── index.html          # Archivo principal HTML
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidad JavaScript
└── README.md           # Documentación
```

## 🚀 **Cómo Usar**

### **Instalación**
1. Descarga todos los archivos en una carpeta
2. Abre `index.html` en tu navegador web
3. ¡Listo! La aplicación funcionará inmediatamente

### **Uso Básico**

#### **Búsqueda en el Primer Segmento:**
1. Ingresa criterios en los campos de búsqueda
2. Haz clic en "Buscar" o presiona Enter
3. Los resultados se filtrarán automáticamente
4. Usa "Limpiar" para resetear la búsqueda

#### **Búsqueda en el Segundo Segmento:**
1. Ingresa el número de pedido
2. Haz clic en "Buscar" o presiona Enter
3. Los resultados se mostrarán en la tabla inferior

#### **Búsqueda Principal:**
1. Usa el campo de búsqueda en el header
2. La búsqueda se aplicará a ambos segmentos

#### **Exportación:**
1. Haz clic en "Exportar CSV" en el header
2. Se descargará un archivo CSV con todos los datos

### **Navegación**
- **Pestañas de Menú**: Cambia entre diferentes secciones
- **Pestañas de Navegación**: Alterna entre modos de trabajo
- **Campo de Fórmula**: Muestra información contextual

## 🎨 **Características de Diseño**

- **Colores Profesionales**: Paleta de colores corporativa
- **Tipografía Clara**: Fuentes legibles y jerarquía visual
- **Sombras y Efectos**: Diseño moderno con profundidad
- **Hover Effects**: Interacciones visuales intuitivas
- **Scrollbars Personalizados**: Estilo consistente en todos los navegadores

## 📱 **Responsive Design**

La aplicación se adapta automáticamente a:
- **Desktop**: Vista completa con todas las funcionalidades
- **Tablet**: Layout optimizado para pantallas medianas
- **Mobile**: Diseño vertical con navegación táctil

## 🔧 **Personalización**

### **Modificar Datos de Ejemplo**
Edita el archivo `script.js` y modifica los arrays:
- `segment1Data`: Datos del primer segmento
- `segment2Data`: Datos del segundo segmento

### **Cambiar Colores**
Modifica las variables CSS en `styles.css`:
- Colores principales
- Gradientes
- Estados hover y activos

### **Agregar Nuevas Funcionalidades**
Extiende `script.js` con:
- Nuevos filtros de búsqueda
- Validaciones adicionales
- Integración con APIs externas

## 🌟 **Ventajas de la Aplicación**

1. **Sin Dependencias Externas**: Funciona offline
2. **Rápida**: Carga instantánea sin servidor
3. **Segura**: No requiere conexión a internet
4. **Portable**: Funciona en cualquier navegador moderno
5. **Mantenible**: Código limpio y bien estructurado

## 🚀 **Futuras Mejoras**

- [ ] Integración con bases de datos
- [ ] Autenticación de usuarios
- [ ] Historial de búsquedas
- [ ] Filtros avanzados
- [ ] Gráficos y estadísticas
- [ ] Modo oscuro
- [ ] Notificaciones en tiempo real

## 📞 **Soporte**

Para cualquier consulta o sugerencia sobre la aplicación, contacta al equipo de desarrollo.

---

**Desarrollado con ❤️ para optimizar la gestión de traspasos** 