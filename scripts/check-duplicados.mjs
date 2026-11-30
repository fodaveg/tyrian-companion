// Lanza check-duplicados, el trinquete de codigo duplicado compartido por los repos de David
// (https://git.dualhand.com/fodaveg/check-duplicados). No es una devDependency: el repo no se lee sin
// sesion, asi que se ejecuta por ssh fijado a un tag. Esta es la unica copia de la URL y del tag;
// el gate (scripts/gate-steps.mjs) y `npm run check:duplicados` pasan por aqui.
// Uso: node scripts/check-duplicados.mjs [--sellar [--aceptar "<motivo>"] | --diff <base>]
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const CHECK_DUPLICADOS_SOURCE = 'git+ssh://git@git.dualhand.com/fodaveg/check-duplicados.git#v0.1.0';

/**
 * Corre la herramienta con los argumentos dados y devuelve su codigo de salida. Si el proceso no
 * arranca (sin npx, sin permiso) lo explica en `err` y devuelve 1: nunca un verde por omision.
 */
export function runCheckDuplicados(args, { spawn = spawnSync, err = process.stderr } = {}) {
	const result = spawn('npx', ['--yes', CHECK_DUPLICADOS_SOURCE, ...args], { stdio: 'inherit' });
	if (result.error) {
		err.write(`check-duplicados: no se pudo lanzar npx: ${result.error.message}\n`);
		return 1;
	}
	if (typeof result.status === 'number') return result.status;
	err.write(`check-duplicados: npx terminó sin código de salida (señal ${result.signal ?? 'desconocida'})\n`);
	return 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	process.exit(runCheckDuplicados(process.argv.slice(2)));
}
