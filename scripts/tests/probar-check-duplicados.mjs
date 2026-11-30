import { CHECK_DUPLICADOS_SOURCE, runCheckDuplicados } from '../check-duplicados.mjs';

const failures = [];

testPropagatesTheExitCodeAndPassesTheArguments();
testStartFailureIsExplainedAndIsRed();
testSignalWithoutStatusIsRed();

if (failures.length > 0) {
	for (const failure of failures) process.stderr.write(`check-duplicados suite: ${failure}\n`);
	process.stderr.write(`check-duplicados suite: FAIL (${failures.length})\n`);
	process.exitCode = 1;
} else {
	process.stdout.write('check-duplicados suite: PASS\n');
}

function assert(condition, message) {
	if (!condition) failures.push(message);
}

/** Escritor de stderr que guarda lo escrito. */
function memoryStream() {
	const chunks = [];
	return { write: (text) => chunks.push(text), text: () => chunks.join('') };
}

/** `spawn` falso que registra la llamada y devuelve el resultado dado. */
function fakeSpawn(result) {
	const calls = [];
	const spawn = (command, args, options) => {
		calls.push({ command, args, options });
		return result;
	};
	return { spawn, calls };
}

function testPropagatesTheExitCodeAndPassesTheArguments() {
	for (const status of [0, 1, 2]) {
		const { spawn, calls } = fakeSpawn({ status });
		const code = runCheckDuplicados(['--sellar', '--aceptar', 'motivo'], { spawn, err: memoryStream() });
		assert(code === status, `the exit code ${status} was not propagated (got ${code})`);
		assert(calls.length === 1 && calls[0].command === 'npx', 'it did not launch npx exactly once');
		assert(
			calls[0].args.join('|') === ['--yes', CHECK_DUPLICADOS_SOURCE, '--sellar', '--aceptar', 'motivo'].join('|'),
			`the arguments were not passed through: ${calls[0].args.join(' ')}`,
		);
		assert(calls[0].options.stdio === 'inherit', 'the tool output must reach the terminal');
	}
}

function testStartFailureIsExplainedAndIsRed() {
	const err = memoryStream();
	const { spawn } = fakeSpawn({ status: null, error: new Error('spawn npx ENOENT') });
	const code = runCheckDuplicados([], { spawn, err });
	assert(code === 1, `a process that cannot start must be red (got ${code})`);
	assert(err.text().includes('no se pudo lanzar npx') && err.text().includes('ENOENT'), `the start failure was not explained: ${err.text()}`);
}

function testSignalWithoutStatusIsRed() {
	const err = memoryStream();
	const { spawn } = fakeSpawn({ status: null, signal: 'SIGKILL' });
	const code = runCheckDuplicados([], { spawn, err });
	assert(code === 1, `a process killed by a signal must be red (got ${code})`);
	assert(err.text().includes('SIGKILL'), `the signal was not named: ${err.text()}`);
}
