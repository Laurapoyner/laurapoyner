// Kør fra projektets rod med Node.js. Ingen eksterne pakker.
import { readFileSync, statSync } from 'node:fs';
import { resolve, dirname, sep } from 'node:path';
import { Script, runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';

const rod = resolve('dist');
const laes = sti => readFileSync(resolve(rod, sti), 'utf8');
const filer = new Set();

function tjekFil(sti, fra = rod) {
  if (fra === rod && /^\/?[a-z-]*$/.test(sti)) sti = (sti.replace(/^\//, '') || 'index') + '.html';
  const fil = resolve(fra, sti);
  assert(fil.startsWith(rod + sep), 'Fil uden for dist: ' + sti);
  const info = statSync(fil, {throwIfNoEntry:false});
  assert(info?.isFile() && info.size > 0, 'Mangler fil: ' + sti);
  filer.add(fil);
}
for (const side of ['index', 'projekter', 'some-cases', 'billeder', 'om-mig']) {
  const html = laes(side + '.html');
  assert.equal((html.match(/<h1>/g) ?? []).length, 1, 'Kontrollér overskriften i ' + side);
  for (const [,url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (!/^(?:#|https:|mailto:)/.test(url)) tjekFil(url.split(/[?#]/, 1)[0]);
  }
}
for (const [,sti] of laes('css/stil.css').matchAll(/url\(["']?([^)"']+)["']?\)/g)) {
  tjekFil(sti, dirname(resolve(rod,'css/stil.css')));
}
new Script(laes('js/site.js'));
const data = runInNewContext(laes('js/indhold.js') + '\n;({projekter, cases, fotos})', {}, {timeout: 1000});
for (const [type, liste] of Object.entries(data)) {
  const ids = new Set(['top','kontakt','indhold','oversigt','menu']);
  for (const i of liste) {
    assert(typeof i.id === 'string' && /^[a-z0-9-]+$/.test(i.id) && !ids.has(i.id), 'Ugyldigt eller gentaget id: ' + i.id);
    ids.add(i.id);
    assert(i.kategori?.trim(), 'Mangler kategori i ' + i.id);
    if (i.ogsaa) {
      assert(Array.isArray(i.ogsaa) && i.ogsaa.every(k=>k.trim() && k !== 'Alle'), 'Ugyldigt filter i ' + i.id);
      assert.equal(new Set([i.kategori, ...i.ogsaa]).size, i.ogsaa.length + 1, 'Gentaget filter i ' + i.id);
    }
    if (type === 'fotos') {
      assert(i.alt?.trim(), 'Mangler billedtekst i ' + i.id);
      tjekFil(i.fil);
    } else {
      for (const felt of ['titel','opgave','loesning','rolle','kort']) {
        assert(i[felt]?.trim(), 'Mangler ' + felt + ' i ' + i.id);
      }
      assert(Array.isArray(i.fag), 'Mangler fag i ' + i.id);
      if (i.mobil || ['Hjemmesider', 'Webapps'].includes(i.kategori)) {
        assert(i.billede && i.mobil && i.alt && i.billede !== i.mobil, 'Tjek computer- og mobilbillede i ' + i.id);
        tjekFil(i.mobil);
      }
      if (i.format === 'plukliste') {
        tjekFil(i.varefoto);
        tjekFil(i.mobilvideo);
      }
      if (i.id === 'flagtraening') {
        tjekFil('video/flagtraening-computer.mp4');
        tjekFil('video/flagtraening-mobil.mp4');
      }
      if (i.id === 'lageranalyse') {
        assert(i.illustration === 'lager' && i.salg && i.lager && !i.billede && !i.mobil, 'Brug kun illustrationen til Salg & lager');
      } else if (i.kategori === 'Video') {
        assert(i.film?.length && new Set(i.film.map(k=>k.video)).size === i.film.length, 'Manglende eller gentaget video i ' + i.id);
        for (const k of i.film) {
          assert(k.titel?.trim() && k.alt?.trim() && /^\d+:[0-5]\d$/.test(k.tid), 'Tjek videotekst og tid i ' + i.id);
          tjekFil(k.video);
          tjekFil(k.billede);
        }
      } else if (i.billede) tjekFil(i.billede);
      else assert.fail('Mangler billede i ' + i.id);
      for (const [fil, alt] of i.serie || []) {
        assert(alt?.trim(), 'Mangler billedtekst i ' + i.id);
        tjekFil(fil);
      }
      if (i.relateret) {
        const [sti, id] = i.relateret.split('#');
        tjekFil(sti);
        const maal = { 'projekter': data.projekter, 'some-cases': data.cases, 'billeder': data.fotos };
        assert(maal[sti]?.some(j=>j.id===id), 'Ugyldigt link i ' + i.id + ' til ' + i.relateret);
      }
      if (i.link) assert.equal(new URL(i.link).protocol, 'https:', 'Brug HTTPS i ' + i.id);
    }
  }
  console.log(type, liste.length);
}
console.log('5 sider kontrolleret. Alle ' + filer.size + ' lokale filreferencer virker.');
