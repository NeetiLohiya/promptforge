import os

base_dir = r"C:\Users\Ritesh\.gemini\antigravity\scratch\promptforge"
index_path = os.path.join(base_dir, "index.html")
css_path = os.path.join(base_dir, "styles.css")
js_path = os.path.join(base_dir, "script.js")

target_path = r"c:\Users\Ritesh\Desktop\AntiGravity\New folder\index.html"

with open(index_path, 'r', encoding='utf-8') as f:
    html = f.read()

with open(css_path, 'r', encoding='utf-8') as f:
    css = f.read()

with open(js_path, 'r', encoding='utf-8') as f:
    js = f.read()

html = html.replace('<link rel="stylesheet" href="styles.css">', f'<style>\n{css}\n</style>')
html = html.replace('<script defer src="script.js"></script>', f'<script>\n{js}\n</script>')

with open(target_path, 'w', encoding='utf-8') as f:
    f.write(html)

print("Merged successfully!")
