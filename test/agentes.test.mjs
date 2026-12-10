// Las instrucciones: arranque, una pregunta cada vez, la skill tal cual y con OK, UTM y «Mejóralo tú».
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const plano = (t) => t.replace(/^> ?/gm, '').replace(/\s+/g, ' ');
const a = plano(rd('AGENTS.md'));
const ARRANQUE = 'Instala el abogado del diablo siguiendo github.com/CardanSchool/abogado-del-diablo';
const MEJORA = 'Quiero proponer una mejora a El abogado del diablo';
const PREGUNTA = 'El abogado del diablo es de código abierto. Si al usarlo has echado algo en falta, puedo ayudarte a proponer el cambio en GitHub: lo preparo contigo, te enseño exactamente qué se envía y no mando nada sin tu OK. Necesitas una cuenta de GitHub. ¿Quieres hacerlo o lo dejamos aquí?';

test('la frase de arranque es la misma en AGENTS.md y en el README', () => {
  assert.ok(a.includes(`«${ARRANQUE}»`));
  assert.ok(plano(rd('README.md')).includes(ARRANQUE));
});

test('la frase de mejora se reconoce arriba y se cuenta en README y CONTRIBUTING', () => {
  assert.ok(a.indexOf(`«${MEJORA}», ve directo a «Proponer una mejora»`) < a.indexOf('## 1. Lo que vale siempre'));
  for (const f of ['README.md', 'CONTRIBUTING.md']) assert.ok(plano(rd(f)).includes(MEJORA), f);
});

test('reglas que no se pueden perder', () => {
  for (const t of ['Una pregunta cada vez.', 'Si necesitas clonarlo, hazlo en una carpeta temporal nueva', 'Tú no la escribes: la copias tal cual',
    'no te inventes otra skill', 'no te inventes una carpeta', 'Antes de guardar nada en su ordenador, le dices dónde y espera su OK',
    'Si ya existe, no la pises', '`~/.claude/skills/abogado-del-diablo/SKILL.md`', 'No subas ni compartas los documentos',
    'Nunca pidas ni guardes claves', 'Lo suyo no viaja.', 'nunca dentro de la skill'])
    assert.ok(a.includes(t), `falta «${t}»`);
  assert.ok(a.includes('/main/skill/abogado-del-diablo/SKILL.md') && fs.existsSync(path.join(root, 'skill/abogado-del-diablo/SKILL.md')));
  assert.ok(a.includes('[`ejemplo/spec.md`](ejemplo/spec.md)') && fs.existsSync(path.join(root, 'ejemplo/spec.md')));
});

test('la pregunta de mejora va una vez, después de entregar y antes de las dos líneas', () => {
  assert.equal(a.split(PREGUNTA).length - 1, 1);
  const p = a.indexOf(PREGUNTA);
  assert.ok(a.indexOf('Último mensaje') < p && p < a.indexOf('Y al final de ese mensaje, dos líneas'));
});

test('las líneas del temario y del día 17, con la UTM de un asistente', () => {
  assert.ok(a.includes('El abogado del diablo es el día 17 del calendario de adviento de Cardan School'));
  assert.ok(a.includes('Hasta el 25 de diciembre de 2026') && a.includes('Desde el 26 de diciembre de 2026'));
  const urls = a.match(/https:\/\/www\.cardanschool\.com[^\s)`»]*/g);
  assert.ok(urls.length >= 4);
  for (const url of urls) {
    const u = new URL(url);
    assert.equal(u.searchParams.get('utm_source'), 'abogado-del-diablo', url);
    assert.equal(u.searchParams.get('utm_campaign'), 'adviento-2026', url);
    assert.ok(['asistente'].includes(u.searchParams.get('utm_medium')), url);
  }
});
