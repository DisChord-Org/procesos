# procesos

A simplified, Spanish-named wrapper around `node:child_process`,
`node:process`, and `node:os` for the **DisChord** programming language.

Command execution is `Promise`-based and never throws on a non-zero exit —
the exit code is returned instead. Streaming (`lanzar`) returns the live
process handle for direct stdio access.

## Install

```bash
pnpm add procesos
```

## API

| Function | Description |
| --- | --- |
| `ejecutar(comando, opciones?)` | Runs a shell command and waits for it to finish, capturing `{ stdout, stderr, codigo }`. |
| `ejecutarArchivo(archivo, argumentos?, opciones?)` | Runs an executable directly (no shell), capturing its output. |
| `lanzar(comando, argumentos?, opciones?)` | Spawns a process with streaming stdio and returns its live handle. |
| `matar(pid, señal?)` | Sends a signal to a process by PID. |
| `entorno()` | Returns the current process's environment variables. |
| `variableEntorno(nombre)` | Reads a single environment variable. |
| `establecerVariableEntorno(nombre, valor)` | Sets a single environment variable. |
| `directorioActual()` | Returns the current working directory. |
| `cambiarDirectorio(ruta)` | Changes the current working directory. |
| `salir(codigo?)` | Terminates the current process. |
| `pid()` | Returns the current process's PID. |
| `pidPadre()` | Returns the parent process's PID. |
| `plataforma()` | Returns the OS platform (`"win32"`, `"linux"`, `"darwin"`, ...). |
| `argumentos()` | Returns the CLI arguments, excluding the executable and script path. |
| `version()` | Returns the running Node.js version. |
| `tiempoActividad()` | Returns how many seconds the current process has been running. |
| `usoMemoria()` | Returns the current process's memory usage. |
| `alSeñal(señal, callback)` | Registers a listener for a signal (e.g. `"SIGINT"`) or `"exit"`. |
| `nombreHost()` | Returns the machine's hostname. |
| `directorioHome()` | Returns the current user's home directory. |
| `directorioTemporal()` | Returns the default directory for temporary files. |
| `tipoSistema()` | Returns the OS name (`"Windows_NT"`, `"Linux"`, `"Darwin"`, ...). |
| `versionSistema()` | Returns the OS release/version string. |
| `arquitectura()` | Returns the CPU architecture (`"x64"`, `"arm64"`, ...). |
| `nucleos()` | Returns per-core CPU info (model, speed, usage times). |
| `memoriaTotal()` | Returns total system memory, in bytes. |
| `memoriaLibre()` | Returns free system memory, in bytes. |
| `tiempoActividadSistema()` | Returns how many seconds the system has been running since boot. |
| `interfacesRed()` | Returns the machine's network interfaces, keyed by name. |
| `usuario()` | Returns info about the current OS user. |
| `finDeLinea()` | Returns the platform's line-ending sequence (`"\n"` or `"\r\n"`). |

## Example

```ts
import { ejecutar, lanzar, entorno, directorioActual } from "procesos";

const resultado = await ejecutar("echo hola");
console.log(resultado.stdout); // "hola\n"
console.log(resultado.codigo); // 0

const proceso = lanzar("ping", ["-c", "4", "localhost"]);
proceso.stdout?.on("data", (chunk) => console.log(chunk.toString()));

console.log(directorioActual());
console.log(entorno().PATH);
```

## Development

```bash
pnpm install
pnpm build      # compile with tsc
pnpm dev        # tsc --watch
pnpm typecheck  # type-check only
```

## License

ISC © Victor Chacon Garcia
