# Serie a Serie · app PWA para GitHub Pages

Contenido de esta carpeta:

- `index.html`, `sw.js`, `manifest.webmanifest`, `icons/`, `img/` → **tu versión** (puedes editar rutinas y ejercicios).
- `companero/` → **versión de tu compañero** (rutinas y ejercicios en solo lectura; puede rellenar pesos, repeticiones y ver todo lo demás).

## 1. Subir a GitHub

1. Entra en https://github.com e inicia sesión (o crea una cuenta gratuita).
2. Arriba a la derecha: **+ → New repository**. Nombre, por ejemplo, `serie-a-serie`. Déjalo en **Public** y pulsa **Create repository**.
3. En el repositorio nuevo pulsa **uploading an existing file**.
4. Descomprime este zip en tu ordenador y arrastra **todo su contenido** (no la carpeta contenedora): `index.html`, `sw.js`, `manifest.webmanifest`, `icons`, `img` y `companero`. Si el navegador no deja arrastrar carpetas, usa Chrome o Edge en el ordenador.
5. Pulsa **Commit changes**.

## 2. Activar GitHub Pages

1. En el repositorio: **Settings → Pages**.
2. En *Build and deployment* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)** y **Save**.
3. A los 1-2 minutos aparece la dirección:
   - Tu app: `https://TU-USUARIO.github.io/serie-a-serie/`
   - App de tu compañero: `https://TU-USUARIO.github.io/serie-a-serie/companero/`

## 3. Instalar en el móvil

- **Android (Chrome):** abre la dirección → menú ⋮ → **Instalar aplicación** (o *Añadir a pantalla de inicio*).
- **iPhone (Safari):** abre la dirección → botón Compartir → **Añadir a pantalla de inicio**.

Pasa a tu compañero solo la dirección que termina en `/companero/`.

## Cosas que debes saber

- **Los datos se guardan en cada móvil**, no se sincronizan. En *Rutinas → Copia de seguridad* puedes descargar una copia y restaurarla en otro móvil. Haz copia de vez en cuando.
- **La versión del compañero bloquea la edición en la propia app**, pero no es una protección de seguridad: si alguien abre la dirección principal, puede editar. Solo le das el enlace `/companero/`.
- Con un repositorio público las fotos del dossier quedan accesibles por internet. Los repositorios privados con Pages requieren un plan de pago de GitHub.
- **Para actualizar**: sube los archivos nuevos al repositorio (Add file → Upload files, sobrescribe). Si cambias fotos o iconos, cambia el número de `VERSION` al principio de `sw.js` (por ejemplo `sas-owner-v2`) para que los móviles las vuelvan a descargar.
- La versión del compañero siempre muestra las rutinas que lleve el código. Si añades rutinas nuevas, hay que regenerar y volver a subir los archivos.
