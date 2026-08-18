import {
    exec as execCallback,
    execFile as execFileCallback,
    spawn,
    ChildProcess,
} from "node:child_process";
import type { ExecOptions, ExecFileOptions, SpawnOptions } from "node:child_process";
import * as os from "node:os";

export interface ExecResult {
    stdout: string;
    stderr: string;
    codigo: number | null;
}

/** Extracts a numeric exit code from an exec/execFile error, or null when it isn't one (e.g. ENOENT). */
function codeFromError(error: { code?: string | number } | null): number | null {
    if (!error) return 0;
    return typeof error.code === "number" ? error.code : null;
}

/** Runs a command through a subshell, capturing its output instead of streaming it. */
export function runCommand(command: string, options?: ExecOptions): Promise<ExecResult> {
    return new Promise((resolve) => {
        execCallback(command, { encoding: "utf8", ...options }, (error, stdout, stderr) => {
            resolve({
                stdout: stdout.toString(),
                stderr: stderr.toString(),
                codigo: codeFromError(error ?? null),
            });
        });
    });
}

/** Runs an executable directly (no shell), capturing its output. */
export function runFile(file: string, args?: string[], options?: ExecFileOptions): Promise<ExecResult> {
    return new Promise((resolve) => {
        execFileCallback(file, args ?? [], { encoding: "utf8", ...options }, (error, stdout, stderr) => {
            resolve({
                stdout: stdout.toString(),
                stderr: stderr.toString(),
                codigo: codeFromError(error as { code?: string | number } | null),
            });
        });
    });
}

/** Spawns a process with streaming stdio, returning the live handle. */
export function spawnProcess(command: string, args?: string[], options?: SpawnOptions): ChildProcess {
    return spawn(command, args ?? [], options ?? {});
}

/** Sends a signal to a process by PID. */
export function killProcess(pid: number, signal?: NodeJS.Signals | number): boolean {
    return process.kill(pid, signal);
}

/** Returns the current process's environment variables. */
export function getEnv(): NodeJS.ProcessEnv {
    return process.env;
}

/** Reads a single environment variable. */
export function getEnvVar(name: string): string | undefined {
    return process.env[name];
}

/** Sets a single environment variable for the current process. */
export function setEnvVar(name: string, value: string): void {
    process.env[name] = value;
}

/** Returns the current working directory. */
export function getCwd(): string {
    return process.cwd();
}

/** Changes the current working directory. */
export function setCwd(path: string): void {
    process.chdir(path);
}

/** Terminates the current process. */
export function exitProcess(code?: number): never {
    return process.exit(code);
}

/** Returns the current process's PID. */
export function getPid(): number {
    return process.pid;
}

/** Returns the parent process's PID. */
export function getParentPid(): number {
    return process.ppid;
}

/** Returns the operating system platform. */
export function getPlatform(): NodeJS.Platform {
    return process.platform;
}

/** Returns the CLI arguments, excluding the executable and script path. */
export function getArgs(): string[] {
    return process.argv.slice(2);
}

/** Returns the running Node.js version. */
export function getVersion(): string {
    return process.version;
}

/** Returns how many seconds the current process has been running. */
export function getUptime(): number {
    return process.uptime();
}

/** Returns the current process's memory usage. */
export function getMemoryUsage(): NodeJS.MemoryUsage {
    return process.memoryUsage();
}

/** Registers a listener for a process signal (e.g. SIGINT, SIGTERM) or lifecycle event (e.g. exit). */
export function onSignal(signal: NodeJS.Signals | "exit", listener: (...args: unknown[]) => void): void {
    process.on(signal, listener);
}

/** Returns the machine's hostname. */
export function getHostname(): string {
    return os.hostname();
}

/** Returns the current user's home directory. */
export function getHomedir(): string {
    return os.homedir();
}

/** Returns the default directory for temporary files. */
export function getTmpdir(): string {
    return os.tmpdir();
}

/** Returns the OS name (e.g. "Windows_NT", "Linux", "Darwin"). */
export function getOsType(): string {
    return os.type();
}

/** Returns the OS release/version string. */
export function getOsRelease(): string {
    return os.release();
}

/** Returns the CPU architecture (e.g. "x64", "arm64"). */
export function getArch(): string {
    return os.arch();
}

/** Returns per-core CPU info. */
export function getCpus(): os.CpuInfo[] {
    return os.cpus();
}

/** Returns total system memory, in bytes. */
export function getTotalMemory(): number {
    return os.totalmem();
}

/** Returns free system memory, in bytes. */
export function getFreeMemory(): number {
    return os.freemem();
}

/** Returns how many seconds the system has been running since boot. */
export function getSystemUptime(): number {
    return os.uptime();
}

/** Returns the machine's network interfaces. */
export function getNetworkInterfaces(): NodeJS.Dict<os.NetworkInterfaceInfo[]> {
    return os.networkInterfaces();
}

/** Returns info about the current OS user. */
export function getUserInfo(): os.UserInfo<string> {
    return os.userInfo();
}

/** Returns the platform's line-ending sequence ("\n" or "\r\n"). */
export function getEol(): string {
    return os.EOL;
}
