# Preparar el entorno

Treinta minutos. Al final tendrás tres cosas:

- **Obsidian 1.15.0 o superior** instalado en tu equipo: es donde escribes y organizas el vault.
- **El repositorio** clonado en una carpeta que Obsidian puede abrir.
- **El laboratorio Docker** (`compose.yaml`): Ubuntu 24.04 con las herramientas que validan tu vault (`jq`, `git`, `uv` y `vaultcheck`). Ahí corre el autograding.

---

## 1. Instalar Obsidian

Descarga el instalador **1.15.0** desde la página de releases oficial: <https://github.com/obsidianmd/obsidian-releases/releases/tag/v1.15.0>.

| Sistema | Archivo | Cómo se instala |
|---|---|---|
| Windows | `Obsidian-1.15.0.exe` | Doble clic y sigue el asistente |
| macOS | `Obsidian-1.15.0.dmg` | Abre el `.dmg` y arrastra **Obsidian** a **Applications** |
| Ubuntu 24.04 | `obsidian_1.15.0_amd64.deb` | `sudo apt install ./obsidian_1.15.0_amd64.deb` desde la carpeta de descargas |

Comprueba la versión: abre Obsidian, pulsa el engranaje de abajo a la izquierda (**Settings**) → **General**. En la sección **App** aparece `Current version: 1.15.0` (o una 1.15.x posterior: Obsidian se actualiza solo).

## 2. Clonar el repositorio

### Linux y macOS

```bash
cd ~
git clone https://github.com/ergrato-dev/bc-obsidian.git
cd ~/bc-obsidian
```

### Windows (WSL2)

Obsidian es una aplicación de Windows y la terminal del bootcamp es WSL2 con Ubuntu 24.04. El repositorio va en **tu carpeta de usuario de Windows**, para que Obsidian lo vea como una carpeta normal y detecte al instante los cambios que haces desde la terminal (abrir un vault desde `\\wsl$\` hace que Obsidian no se entere de esos cambios).

Si todavía no tienes WSL2, en **PowerShell como administrador**:

```powershell
wsl --install -d Ubuntu-24.04
```

Después, en la terminal de **Ubuntu 24.04 (WSL)**:

```bash
WIN_HOME="$(wslpath "$(cmd.exe /c 'echo %USERPROFILE%' 2>/dev/null | tr -d '\r')")"
cd "$WIN_HOME"
git clone https://github.com/ergrato-dev/bc-obsidian.git
cd "$WIN_HOME/bc-obsidian"
pwd
```

`pwd` imprime algo como `/mnt/c/Users/tu-usuario/bc-obsidian`. En Windows, esa misma carpeta es `C:\Users\tu-usuario\bc-obsidian`: es la que abrirás desde Obsidian.

## 3. Docker (el laboratorio)

Docker Engine 27+ con Compose v2. En Windows, Docker Desktop con la integración de WSL activada (**Settings → Resources → WSL integration → Ubuntu-24.04**). En Ubuntu, Docker Engine con el repositorio oficial de Docker. En macOS, Docker Desktop u OrbStack.

Desde la raíz del repositorio:

```bash
docker compose build            # imagen bc-obsidian-lab:1
./scripts/verificar-semana.sh --doctor
```

Salida esperada del doctor:

```
  ✅ docker     Docker Compose version v2.x.x
  ✅ bash       GNU bash, version 5.2.21(1)-release (x86_64-pc-linux-gnu)
  ...
Todo listo.
```

Las líneas de `docker` y de las versiones cambian según tu equipo; lo que importa es que todas tengan ✅ y termine en `Todo listo.`

Para abrir una shell dentro del laboratorio:

```bash
docker compose run --rm lab
```

Dentro eres el usuario `alumno` y el repositorio está en `/bc-obsidian`. Sal con `exit`.

La imagen cambia en algunas semanas (la 14 añade Node y pnpm; la 15, PostgreSQL 16). Cuando una semana lo pida, repite `docker compose build`: tus archivos no se tocan, están en el repositorio.

En Linux con Docker Engine (sin Docker Desktop), el lab 02 de la semana 15 necesita llegar a Obsidian en tu equipo por `127.0.0.1`; para eso hay un servicio que usa la red del equipo:

```bash
docker compose --profile host run --rm lab-host
```

## 4. Verificar una semana

```bash
./scripts/verificar-semana.sh 01
```

Corre los checks de la semana dentro del laboratorio contra `bootcamp/week-01-*/3-proyecto/starter/`, que es tu vault del proyecto. Cada check que falla trae una pista con el paso que lo arregla.
