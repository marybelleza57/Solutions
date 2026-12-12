# Guía para actualizar el repositorio del equipo

Esta entrega contiene una versión local actualizada del portal DevCore Solutions S.A.C. No incluye `.git` y no publica cambios por sí sola en GitHub. La finalidad de esta guía es incorporar los archivos al historial del equipo sin sobrescribir la rama estable.

## 1. Repositorio identificado en el informe

En las evidencias del informe de avance se muestra el repositorio `marybelleza57/DevCore-Solutions`:

`https://github.com/marybelleza57/DevCore-Solutions`

Confirma con la persona que administra el repositorio que este enlace siga vigente y que tengas permiso de escritura. Si el grupo utiliza otro remoto, reemplaza la URL por la que confirme el administrador.

## 2. Revisar el remoto y las ramas existentes

Si todavía no tienes una copia local:

```bash
git clone https://github.com/marybelleza57/DevCore-Solutions.git
cd DevCore-Solutions
git remote -v
git fetch origin
git branch -a
```

Si ya tienes el repositorio clonado, entra a esa carpeta y ejecuta:

```bash
git status
git remote -v
git fetch origin
git branch -a
```

**Importante:** el informe presenta evidencias donde aparece `master`, y en la estrategia posterior describe `main` y `develop`. No supongas el nombre de la rama estable: usa `git branch -a` para comprobarlo. Si existe `develop`, actualízala antes de crear tu rama de trabajo.

## 3. Crear una rama de actualización

Si el equipo tiene `develop`:

```bash
git switch develop
git pull origin develop
git switch -c feature/actualizacion-portal-imagenes
```

Si `develop` no existe, coordina su creación con el administrador del repositorio. No la crees por tu cuenta si el grupo tiene otro flujo acordado.

## 4. Copiar los archivos y revisar diferencias

1. Descomprime `DevCore-Solutions-Actualizado.zip`.
2. Copia el contenido de la carpeta `DevCore-Solutions-Actualizado` dentro de la carpeta del repositorio clonado.
3. Conserva la carpeta `.git` del repositorio clonado.
4. No elimines archivos de backend, automatización, documentación u otras áreas del grupo que no formen parte de esta entrega.
5. Revisa los cambios:

```bash
git status
git diff --stat
git diff
```

## 5. Registrar y publicar la actualización

```bash
git add -A
git status
git diff --cached --stat
git commit -m "feat: actualizar portal e imagenes de servicios"
git push -u origin feature/actualizacion-portal-imagenes
```

Luego, en GitHub, crea un Pull Request desde `feature/actualizacion-portal-imagenes` hacia `develop`. En la descripción resume los cambios, las imágenes incorporadas y las pruebas realizadas.

## 6. Integrar a la rama estable

Después de la revisión y aprobación del equipo:

1. Fusiona el Pull Request hacia `develop`.
2. Ejecuta las pruebas manuales de `PRUEBAS_MANUALES.md`.
3. Cuando el grupo valide la versión, crea un Pull Request desde `develop` hacia la rama estable que exista (`main` o `master`).
4. Si el repositorio usa etiquetas de versión, registra la versión aprobada por el equipo.

No hagas `push` directo a `main` o `master` salvo que el responsable del repositorio lo indique expresamente.

## 7. Evidencias para guardar

- `git branch -a` mostrando las ramas existentes.
- `git status` y `git diff --stat` antes del commit.
- Commit con el mensaje de actualización.
- Pull Request creado y aprobado.
- Carpeta `assets/images/` con los recursos incorporados.
- Capturas de la portada, catálogo, login, panel, ventas, consultas y reportes.

**Alcance de esta entrega:** los archivos están preparados localmente. La publicación en GitHub requiere iniciar sesión con una cuenta autorizada y completar los pasos anteriores.
