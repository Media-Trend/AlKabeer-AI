import sys
path, src = sys.argv[1], sys.argv[2]
tag = '<script src="%s"></script>' % src
s = open(path, encoding='utf-8').read()
if tag in s:
    print('already injected')
    sys.exit(0)
i = s.rfind('</body>')
if i == -1:
    print('FAIL: no </body>')
    sys.exit(1)
if i < len(s) * 0.95:
    print('FAIL: last </body> at %d of %d, not the document end' % (i, len(s)))
    sys.exit(1)
s = s[:i] + tag + '\n' + s[i:]
open(path, 'w', encoding='utf-8').write(s)
print('injected %s at %d of %d (%.2f%%)' % (src, i, len(s), 100.0 * i / len(s)))
