import { NextRequest } from 'next/server';
import { promises as fs } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { exec as _exec } from 'child_process';
import { promisify } from 'util';
const exec = promisify(_exec);


type Body = { language: 'c'; source: string; stdin?: string };


export async function POST(req: NextRequest) {
    try {
        const body = (await req.json()) as Body;
        if (body.language !== 'c') {
            return new Response(JSON.stringify({ error: 'Only C supported in Week 1' }), { status: 400 });
        }


        const work = await fs.mkdtemp(join(tmpdir(), 'run-'));
        const srcPath = join(work, 'main.c');
        const inPath = join(work, 'input.txt');
        await fs.writeFile(srcPath, body.source, 'utf8');
        await fs.writeFile(inPath, body.stdin ?? '', 'utf8');


        // Build and run inside Docker (gcc:14)
        const dockerCmd = [
            'docker run --rm --network=none --cpus=1 --memory=256m',
            `-v "${work}:/work:rw"`,
            'gcc:14',
            `bash -lc "set -euo pipefail; cd /work; gcc -O0 -g -static -pipe -Wall -Wextra -o main main.c; timeout 3s ./main < input.txt"`
        ].join(' ');


        let stdout = '', stderr = '';
        try {
            const { stdout: out, stderr: err } = await exec(dockerCmd, { maxBuffer: 1024 * 1024 });
            stdout = out; stderr = err;
        } catch (e: any) {
            // include partial buffers if available
            stdout = e.stdout ?? '';
            stderr = e.stderr ?? String(e.message || e);
        }


        return new Response(JSON.stringify({ stdout, stderr }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    } catch (e: any) {
        return new Response(JSON.stringify({ error: String(e?.message || e) }), { status: 500 });
    }
}