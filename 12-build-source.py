#!/usr/bin/env python3
"""Rebuild index.html without changing feature order or any source bytes.
Run: python3 build-source.py [--check] [--output path]
No packages, network access, credentials, or service costs are required.
"""
from pathlib import Path
import argparse,hashlib,json
p=argparse.ArgumentParser();p.add_argument('--check',action='store_true');p.add_argument('--output',default='index.html');args=p.parse_args()
root=Path(__file__).resolve().parent
manifest=json.loads((root/'source-manifest.json').read_text())
text=(root/'app-template.html').read_bytes()
for name in manifest['scripts']:
 if Path(name).name!=name:raise SystemExit('Invalid source name')
 marker=('<!-- ALKABEER_SOURCE:'+name+' -->').encode()
 if text.count(marker)!=1:raise SystemExit('Missing or duplicate source marker: '+name)
 content=(root/name).read_bytes()
 if b'</script' in content.lower():raise SystemExit('Unsafe script terminator: '+name)
 text=text.replace(marker,content)
output=root/args.output
if args.check:
 if not output.exists() or output.read_bytes()!=text:raise SystemExit('Build differs from '+str(output))
 print('PASS: source rebuild is byte-identical to '+output.name)
else:
 output.write_bytes(text);print('Built '+str(output)+' ('+str(len(text))+' bytes)')
print('SHA256 '+hashlib.sha256(text).hexdigest())
