Quelle der App. Bauen (im Repo-Root):
python3 -c "t=open('src/template.html').read();open('index.html','w').write(t.replace('/*DATA*/',open('src/data_all.js').read()).replace('/*SK*/',open('src/sk/sketches.js').read()))"
