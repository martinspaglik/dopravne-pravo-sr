#!/usr/bin/env python3
"""Safe technical extraction of one pinned Slov-Lex PDF. Not legal review."""
import argparse
import hashlib
import json
import re
import subprocess
from pathlib import Path

SHA = '0f4a28b91186af78331d27dbf578897b0ec2e5e8b85bda0019cb4b24984beb2e'
SOURCE = 'https://static.slov-lex.sk/static/SK/ZZ/2009/8/20261001.print.html'
VERSION = '2026-10-01'
END = '2026-11-30'


def digest(data):
    return hashlib.sha256(data).hexdigest()


def extract(pdf, out):
    if digest(pdf.read_bytes()) != SHA:
        raise ValueError('Different PDF: review the source and configuration first.')
    if out.exists():
        raise FileExistsError('Choose a new output folder; existing files are protected.')
    raw = subprocess.check_output(['pdftotext', '-layout', '-enc', 'UTF-8', str(pdf), '-']).decode('utf-8')
    if raw.count('\f') != 160 or '1.10.2026 do: 30.11.2026' not in raw.split('\f', 1)[0]:
        raise ValueError('Unexpected page count or version.')
    articles = list(re.finditer(r'^ {15,}Čl\.[ \t]+([IVX]+)[ \t]*$', raw, re.M))
    if [m[1] for m in articles] != ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']:
        raise ValueError('Unexpected article boundaries.')
    pars = list(re.finditer(r'^ {15,}§[ \t]*(\d+[a-z]*)[ \t]*$', raw[:articles[1].start()], re.M))
    ids = [m[1] for m in pars]
    if len(ids) != 187 or len(set(ids)) != 187 or ids[0] != '1' or ids[-1] != '146':
        raise ValueError('Unexpected paragraph boundaries.')
    appendix = list(re.finditer(r'^ {15,}Príloha[ \t]*$', raw[articles[-1].end():], re.M))
    if len(appendix) != 1:
        raise ValueError('Unexpected appendix boundaries.')
    cuts = [(0, 'uvod-cl-I')]
    cuts += [(m.start(), 'par-' + m[1]) for m in pars]
    cuts += [(m.start(), 'cl-' + m[1]) for m in articles[1:]]
    cuts += [(articles[-1].end() + appendix[0].start(), 'priloha')]
    cuts += [(len(raw), None)]
    assert cuts == sorted(cuts, key=lambda x: x[0])
    records = []
    fragments = []
    for (start, ident), (end, _) in zip(cuts, cuts[1:]):
        fragment = raw[start:end]
        fragments.append(fragment)
        pages = [raw.count('\f', 0, start) + 1, raw.count('\f', 0, end - 1) + 1]
        records.append({'id': ident, 'file': f'useky/{ident}.txt', 'start_char': start,
                        'end_char_exclusive': end, 'pages': pages,
                        'sha256': digest(fragment.encode('utf-8'))})
    if ''.join(fragments) != raw:
        raise ValueError('Loss of extracted text.')
    out.mkdir(parents=True, exist_ok=False)
    (out / 'useky').mkdir()
    (out / 'zdroj-layout.txt').write_bytes(raw.encode('utf-8'))
    for record, fragment in zip(records, fragments):
        (out / record['file']).write_bytes(fragment.encode('utf-8'))
    recovered = b''.join((out / r['file']).read_bytes() for r in records)
    if recovered != (out / 'zdroj-layout.txt').read_bytes():
        raise ValueError('Round-trip check failed.')
    manifest = {'status': 'technicky_neovereny', 'source': SOURCE, 'valid_from': VERSION,
                'valid_to': END, 'pdf_sha256': SHA, 'text_sha256': digest(recovered),
                'pages': 160, 'paragraph_count': len(pars), 'record_count': len(records),
                'roundtrip_equal': True, 'records': records,
                'warning': 'Raw spans include page headers, footnotes and adjacent headings. Not clean normative units. Review against PDF and HTML before legal use.'}
    (out / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return {k: v for k, v in manifest.items() if k != 'records'}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('pdf', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    print(json.dumps(extract(args.pdf, args.output), ensure_ascii=False, indent=2))
