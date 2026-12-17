"""Build the site.

Sources (all in src/):
  shell.html    title, fonts, styles and the page frame (header, menu, main)
  framework.js  the engine: settings, contacts, sign-in, quizzes, tests, grades
  m1_4.js, m5_8.js, m9_14.js, m15_16.js   the module pages
  tests.js      midpoint and final test questions

Outputs:
  ../index.html   the live site (GitHub Pages)
  preview.html    the same page for the Claude artifact preview (Google Sheet link removed)
"""
import os, re

D = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(D)

def read(name):
    return open(os.path.join(D, name), encoding='utf-8').read()

shell = read('shell.html')
cut = shell.index('</style>') + len('</style>')
head, body = shell[:cut], shell[cut:].strip('\n')

modules = ''.join(read(f) for f in ['m1_4.js', 'm5_8.js', 'm9_14.js', 'm15_16.js'])
fw = read('framework.js').replace('/*@@TESTS@@*/', read('tests.js')).replace('/*@@MODULES@@*/', modules)

title_line = head.split('\n', 1)
site = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Training course for new United Porte team members.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='8' fill='%23f98d37'/%3E%3Cpath d='M12 32V10h16v22' fill='none' stroke='%23131313' stroke-width='4'/%3E%3C/svg%3E">
{head}
</head>
<body>
{body}
<script>
{fw}
</script>
</body>
</html>
'''
open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(site)

# Artifact preview: same page without the Google Sheet link (progress stays in the browser)
preview = re.sub(r'apiUrl: "https://[^"]*"', 'apiUrl: ""', site, count=1)
open(os.path.join(D, 'preview.html'), 'w', encoding='utf-8').write(preview)
print('index.html', len(site))
