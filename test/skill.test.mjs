// La skill: formato válido para cualquier agente, tres personajes y las reglas que no se pueden perder.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'skill', 'abogado-del-diablo');
const md = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
const plano = (t) => t.replace(/\s+/g, ' ');

const fm = md.match(/^---\n([\s\S]*?)\n---\n/);
const campo = (k) => (fm[1].match(new RegExp(`^${k}: (.+)$`, 'm')) || [])[1];

test('cabecera de skill: name igual que su carpeta y description con cuándo usarla', () => {
  assert.ok(fm, 'empieza con la cabecera entre ---');
  assert.equal(campo('name'), 'abogado-del-diablo');
  assert.match(campo('name'), /^[a-z0-9-]{1,64}$/);
  const d = campo('description');
  assert.ok(d && d.length <= 1024, `description de ${d && d.length} caracteres`);
  for (const t of ['abogado del diablo', '¿qué me van a preguntar?', 'destroza esta idea']) assert.ok(d.includes(t), t);
});

test('la skill es un solo archivo y no lleva enlaces ni la publicidad de Cardan School', () => {
  assert.deepEqual(fs.readdirSync(dir), ['SKILL.md']);
  assert.ok(!/https?:\/\//.test(md));
  assert.ok(!md.includes('cardanschool'));
});

test('tres personajes, tres preguntas como mucho cada uno', () => {
  const p = plano(md);
  for (const t of ['La CEO con prisas', 'El dev pesimista', 'La usuaria perdida', 'tres preguntas como mucho']) assert.ok(p.includes(t), t);
});

test('reglas que no se pueden perder', () => {
  const p = plano(md);
  for (const t of ['Preguntas, no veredictos.', 'Todo sale de su documento.', 'No te inventes cifras',
    'Duro con la idea, nunca con la persona.', 'Su documento no sale de aquí.', 'Una sola pregunta, si falta',
    'nunca inventes cómo es una persona real', 'Lo que tu documento no responde', 'Las tres que prepararía primero',
    'Sin escribirle las respuestas', 'No pongas nota a la idea'])
    assert.ok(p.includes(t), `falta «${t}»`);
});

test('el ejemplo es corto, inventado y con agujeros', () => {
  const e = fs.readFileSync(path.join(root, 'ejemplo', 'spec.md'), 'utf8');
  assert.ok(e.length < 1500);
  assert.ok(!/https?:\/\//.test(e));
});
