# Mi Armario Inteligente

App web para subir fotos de prendas, clasificarlas por tipo, color y estilo, y generar outfits compatibles.

## Publicar en Vercel

### Método sencillo
1. Descomprime el archivo ZIP.
2. Crea una cuenta o entra a Vercel.
3. Crea un proyecto nuevo y sube esta carpeta mediante un repositorio de GitHub.
4. Vercel la detectará como sitio estático. No requiere comando de compilación.
5. Pulsa **Deploy**.

### Usando Vercel CLI
```bash
npm install -g vercel
cd closet-style-app
vercel --prod
```

## Funciones incluidas
- Carga de fotos desde teléfono o computador.
- Clasificación por categoría, estilo y color.
- Generación de outfit con parte superior, parte inferior y calzado.
- Inclusión opcional de chaqueta y accesorio.
- Diseño adaptable a celular.
- Guardado local y privado en el navegador.

## Limitación de esta versión
Las prendas se guardan solo en el dispositivo y navegador actual. Para cuentas, sincronización y reconocimiento automático por IA se necesita agregar una base de datos y un servicio de visión.
