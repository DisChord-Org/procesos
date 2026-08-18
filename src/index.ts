import {
    exitProcess,
    getArch,
    getArgs,
    getCpus,
    getCwd,
    getEnv,
    getEnvVar,
    getEol,
    getFreeMemory,
    getHomedir,
    getHostname,
    getMemoryUsage,
    getNetworkInterfaces,
    getOsRelease,
    getOsType,
    getParentPid,
    getPid,
    getPlatform,
    getSystemUptime,
    getTmpdir,
    getTotalMemory,
    getUptime,
    getUserInfo,
    getVersion,
    killProcess,
    onSignal,
    runCommand,
    runFile,
    setCwd,
    setEnvVar,
    spawnProcess,
} from "./internal";

export type { ExecResult as Resultado } from "./internal";
export type { ChildProcess as Proceso } from "node:child_process";
export type { CpuInfo as InfoCpu, NetworkInterfaceInfo as InfoInterfazRed, UserInfo as InfoUsuario } from "node:os";

/**
 * Runs a command through a subshell and waits for it to finish, capturing
 * its output. Never throws: a non-zero exit is reflected in `codigo`.
 * @param comando - Shell command to run.
 * @param opciones - Options forwarded to `node:child_process.exec`.
 */
export async function ejecutar(comando: string, opciones?: Parameters<typeof runCommand>[1]) {
    return runCommand(comando, opciones);
}

/**
 * Runs an executable directly, without going through a shell, and waits
 * for it to finish, capturing its output.
 * @param archivo - Path to the executable.
 * @param argumentos - Arguments passed to the executable.
 * @param opciones - Options forwarded to `node:child_process.execFile`.
 */
export async function ejecutarArchivo(
    archivo: string,
    argumentos?: string[],
    opciones?: Parameters<typeof runFile>[2],
) {
    return runFile(archivo, argumentos, opciones);
}

/**
 * Launches a process with streaming stdio and returns its live handle
 * immediately, without waiting for it to finish.
 * @param comando - Executable or shell command to run.
 * @param argumentos - Arguments passed to the command.
 * @param opciones - Options forwarded to `node:child_process.spawn`.
 */
export function lanzar(comando: string, argumentos?: string[], opciones?: Parameters<typeof spawnProcess>[2]) {
    return spawnProcess(comando, argumentos, opciones);
}

/**
 * Sends a signal to a process, terminating it by default.
 * @param pid - PID of the target process.
 * @param señal - Signal to send (e.g. `"SIGTERM"`). Defaults to `"SIGTERM"`.
 */
export function matar(pid: number, señal?: NodeJS.Signals | number): boolean {
    return killProcess(pid, señal);
}

/**
 * Gets the current process's environment variables.
 */
export function entorno(): NodeJS.ProcessEnv {
    return getEnv();
}

/**
 * Reads a single environment variable.
 * @param nombre - Name of the variable.
 */
export function variableEntorno(nombre: string): string | undefined {
    return getEnvVar(nombre);
}

/**
 * Sets a single environment variable for the current process.
 * @param nombre - Name of the variable.
 * @param valor - Value to assign.
 */
export function establecerVariableEntorno(nombre: string, valor: string): void {
    setEnvVar(nombre, valor);
}

/**
 * Gets the current working directory.
 */
export function directorioActual(): string {
    return getCwd();
}

/**
 * Changes the current working directory.
 * @param ruta - Directory to switch to.
 */
export function cambiarDirectorio(ruta: string): void {
    setCwd(ruta);
}

/**
 * Terminates the current process.
 * @param codigo - Exit code. Defaults to `0`.
 */
export function salir(codigo?: number): never {
    return exitProcess(codigo);
}

/**
 * Gets the current process's PID.
 */
export function pid(): number {
    return getPid();
}

/**
 * Gets the parent process's PID.
 */
export function pidPadre(): number {
    return getParentPid();
}

/**
 * Gets the operating system platform (e.g. `"win32"`, `"linux"`, `"darwin"`).
 */
export function plataforma(): NodeJS.Platform {
    return getPlatform();
}

/**
 * Gets the CLI arguments passed to the current process, excluding the
 * executable and script path.
 */
export function argumentos(): string[] {
    return getArgs();
}

/**
 * Gets the running Node.js version (e.g. `"v22.0.0"`).
 */
export function version(): string {
    return getVersion();
}

/**
 * Gets how many seconds the current process has been running.
 */
export function tiempoActividad(): number {
    return getUptime();
}

/**
 * Gets the current process's memory usage.
 */
export function usoMemoria(): NodeJS.MemoryUsage {
    return getMemoryUsage();
}

/**
 * Registers a listener for a process signal (e.g. `"SIGINT"`, `"SIGTERM"`)
 * or the `"exit"` lifecycle event.
 * @param señal - Signal or lifecycle event to listen for.
 * @param callback - Function to run when it fires.
 */
export function alSeñal(señal: NodeJS.Signals | "exit", callback: (...args: unknown[]) => void): void {
    onSignal(señal, callback);
}

/**
 * Gets the machine's hostname.
 */
export function nombreHost(): string {
    return getHostname();
}

/**
 * Gets the current user's home directory.
 */
export function directorioHome(): string {
    return getHomedir();
}

/**
 * Gets the default directory for temporary files.
 */
export function directorioTemporal(): string {
    return getTmpdir();
}

/**
 * Gets the OS name (e.g. `"Windows_NT"`, `"Linux"`, `"Darwin"`).
 */
export function tipoSistema(): string {
    return getOsType();
}

/**
 * Gets the OS release/version string.
 */
export function versionSistema(): string {
    return getOsRelease();
}

/**
 * Gets the CPU architecture (e.g. `"x64"`, `"arm64"`).
 */
export function arquitectura(): string {
    return getArch();
}

/**
 * Gets per-core CPU info (model, speed, and usage times).
 */
export function nucleos() {
    return getCpus();
}

/**
 * Gets the total system memory, in bytes.
 */
export function memoriaTotal(): number {
    return getTotalMemory();
}

/**
 * Gets the free system memory, in bytes.
 */
export function memoriaLibre(): number {
    return getFreeMemory();
}

/**
 * Gets how many seconds the system has been running since boot.
 */
export function tiempoActividadSistema(): number {
    return getSystemUptime();
}

/**
 * Gets the machine's network interfaces, keyed by name.
 */
export function interfacesRed() {
    return getNetworkInterfaces();
}

/**
 * Gets info about the current OS user (username, home directory, shell, ...).
 */
export function usuario() {
    return getUserInfo();
}

/**
 * Gets the platform's line-ending sequence (`"\n"` on POSIX, `"\r\n"` on Windows).
 */
export function finDeLinea(): string {
    return getEol();
}
