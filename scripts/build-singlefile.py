import base64
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST_DIR = os.path.join(ROOT, 'dist')
os.makedirs(DIST_DIR, exist_ok=True)


def read_text(rel_path):
    with open(os.path.join(ROOT, rel_path.replace('/', os.sep)), 'r', encoding='utf-8') as f:
        return f.read()


def inline_css_fonts(css_text):
    """Inline KaTeX woff2 fonts as base64 data URIs for offline single-file usage."""
    def repl(match):
        url_path = match.group(1).strip('\'"')
        if not url_path.startswith('fonts/'):
            return match.group(0)
        font_full = os.path.join(ROOT, 'assets', 'css', url_path.replace('/', os.sep))
        if not os.path.exists(font_full):
            return match.group(0)
        if url_path.endswith('.woff2'):
            with open(font_full, 'rb') as ff:
                b64 = base64.b64encode(ff.read()).decode('ascii')
            return f'url(data:font/woff2;base64,{b64})'
        return match.group(0)

    return re.sub(r'url\(([^)]+)\)', repl, css_text)


def main():
    html = read_text('index.html')

    # Inline stylesheet <link rel="stylesheet" href="...">
    def css_repl(match):
        href = match.group(1)
        if href.startswith('http') or href.startswith('data:'):
            return match.group(0)
        css = read_text(href)
        if href.endswith('styles.css'):
            css = inline_css_fonts(css)
        return f'<style>\n/* Inlined: {href} */\n{css}\n</style>'

    html = re.sub(r'<link\s+rel="stylesheet"\s+href="([^"]+)"\s*/?>', css_repl, html)

    # Inline script <script src="..."></script>
    def js_repl(match):
        src = match.group(1)
        if src.startswith('http') or src.startswith('data:'):
            return match.group(0)
        js = read_text(src)
        return f'<script>\n/* Inlined: {src} */\n{js}\n</script>'

    html = re.sub(r'<script\s+src="([^"]+)"\s*></script>', js_repl, html)

    out_path = os.path.join(DIST_DIR, 'index.html')
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(html)

    size_kb = os.path.getsize(out_path) / 1024
    print(f'Built single-file bundle: {out_path} ({size_kb:,.1f} KB)')


if __name__ == '__main__':
    main()
