# Automaite — Demo de Agentes de IA Legal y Cobranza

Prototipo funcional para presentar al CEO el potencial de dos agentes de IA en operaciones legales y cobranza en México. **Todos los datos son simulados.**

---

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

> Funciona **100% offline** una vez instalado. No requiere claves de API ni conexión a fuentes externas.

### Build de producción

```bash
npm run build
npm start
```

---

## Estructura de carpetas

```
edf-demo-legal/
├── app/
│   ├── layout.tsx                  # Layout raíz (sidebar + header + footer)
│   ├── page.tsx                    # Dashboard de inicio
│   ├── globals.css                 # Estilos globales y utilidades
│   ├── agente-investigacion/
│   │   └── page.tsx                # Agente 1
│   └── agente-cobranza/
│       └── page.tsx                # Agente 2 (con tabs internos)
│
├── components/
│   ├── layout/                     # Sidebar, header, footer
│   ├── ui/                         # Button, Card, Badge, Toast, InfoCallout
│   ├── agente-investigacion/       # Componentes del Agente 1
│   └── agente-cobranza/            # Componentes del Agente 2 + tabs
│
├── lib/
│   ├── cn.ts                       # Helper de clases (clsx + tailwind-merge)
│   └── mock-data/                  # Datos simulados (investigacion, boletines, plazos)
│
├── tailwind.config.ts              # Tema con paleta brand y semáforo
├── tsconfig.json
└── package.json
```

---

## Notas para la presentación al CEO

### Orden recomendado de navegación (≈5 min)

1. **Dashboard** (`/`) — Abre la app. Lee el hero en voz alta, muestra los 2 agentes y las 3 métricas de impacto. **30 seg.**

2. **Agente 1 · Investigación** (`/agente-investigacion`)
   - Abre el callout *“¿Qué está pasando aquí?”* para mostrar la traducción ejecutiva.
   - Haz clic en el ejemplo **“Constructora Hermes SA de CV”** (semáforo rojo, dramatiza el caso de alto riesgo).
   - Mira cómo se completa cada fuente paralela y aparece el **reporte consolidado**.
   - Expande algunas secciones (los hallazgos críticos aparecen primero).
   - **Cierra señalando** la sección final “Cómo funcionaría en producción”. **2 min.**

3. **Agente 2 · Cobranza** (`/agente-cobranza`)
   - **Tab Demandas:** deja el ejemplo precargado y genera el borrador. Muestra el documento procesal completo. Después, cambia el monto a $500,000 para mostrar el flujo de “fuera de criterios”. **1 min.**
   - **Tab Boletines:** muestra el indicador en vivo y haz clic en el primer boletín (alta prioridad). Lee las acciones sugeridas por la IA y haz clic en *“Crear evento en Calendar”* (toast confirma). **1 min.**
   - **Tab Plazos:** muestra el calendario con eventos coloreados por urgencia, y la lista lateral con días restantes. Haz clic en *“Sincronizar todos los plazos detectados (8)”*. **30 seg.**

### Mensajes clave a transmitir

- **El agente no reemplaza al abogado**: lo libera de tareas mecánicas y repetitivas.
- **Tres palancas de valor**: reducción de tiempo (85%), eliminación de errores procesales (plazos), y escalabilidad (lo mismo opera 10 o 10,000 expedientes).
- **Implementación rápida**: 6-8 semanas para tener un primer agente en producción con auditoría humana en el loop.

---

## Limitaciones del prototipo

Esta demo es un **mockup funcional**, no una integración real. Específicamente:

- Ninguna llamada a Búho Legal, SAT, OFAC, Google Calendar o sistemas judiciales es real. Todas las respuestas vienen de `lib/mock-data/`.
- Los tiempos de “consulta” se simulan con `setTimeout`. La latencia real dependerá de las APIs de los proveedores.
- El borrador de demanda es **plantilla estática personalizada** con los datos del form. En producción, el modelo redactaría párrafos contextuales y citaría jurisprudencia aplicable.
- Los botones “Descargar PDF” y “Descargar Word” disparan toasts. La generación real de documentos requiere un backend.
- No hay autenticación, control de usuarios ni persistencia.

---

## Siguiente paso para producción

Un plan realista para llevar este demo a un piloto productivo:

| Fase | Duración | Entregable |
|------|----------|------------|
| Discovery con el cliente | 1 semana | Catálogo de fuentes, criterios y plantillas |
| Conectores principales | 2-3 semanas | Búho Legal + SAT + OFAC + RENAPO funcionando |
| Motor de scoring de riesgo | 1 semana | Reportes consolidados con semáforo calibrado |
| Conector de boletines + monitoreo | 3-4 semanas | Pipeline diario, 12+ juzgados |
| Motor de redacción de demandas | 2 semanas | Plantillas oficiales del despacho |
| Sincronización Google Calendar | 1 semana | OAuth + eventos automáticos |
| Piloto con 2-3 abogados | 2 semanas | Feedback en producción con human-in-the-loop |
| **Total a piloto productivo** | **~10 semanas** | |

---

## Stack técnico

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** (sin shadcn — todos los componentes son custom)
- **Framer Motion** para transiciones y reveals
- **lucide-react** para iconografía
- Estado local con `useState` (sin backend)

---

Generado para Servicios Financieros XYZ por **Automaite**.
