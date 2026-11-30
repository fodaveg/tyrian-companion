// Lanza check-duplicados, el trinquete de codigo duplicado compartido por los repos de David
// (https://git.dualhand.com/fodaveg/check-duplicados). No es una devDependency: el repo no se lee sin
// sesion, asi que se ejecuta por ssh fijado a un tag. Esta es la unica copia de la URL y del tag;
// el gate (scripts/gate-steps.mjs) y `npm run check:duplicados` pasan por aqui.
// Uso: node scripts/check-duplicados.mjs [--sellar [--aceptar "<motivo>"] | --diff <base>]
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const CHECK_DUPLICADOS_SOURCE = 'git+ssh://git@git.dualhand.com/fodaveg/check-duplicados.git#v0.1.0';

/** Corre la herramienta con los argumentos dados y devuelve su codigo de salida (1 si no arranca). */
export function runCheckDuplicados(args, spawn = spawnSync) {
	const result = spawn('npx', ['--yes', CHECK_DUPLICADOS_SOURCE, ...args], { stdio: 'inherit' });
	return typeof result.status === 'number' ? result.status : 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	process.exit(runCheckDuplicados(process.argv.slice(2)));
}
