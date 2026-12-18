"""MkDocs hook: add ?v=<content hash> to the site's own scripts and stylesheets.

learn.vatphil.com sits behind Cloudflare, which tells browsers to keep .js and
.css files for a year. Without a version in the URL, a visitor who has opened
the site before keeps running the old javascripts/charts.js (or metar.js, or
vatphil.css) after a deploy. The hash changes only when the file does, so
unchanged files stay cached.

Only files from docs/javascripts and docs/stylesheets are touched; Material's
own assets already carry a hash in their file name.
"""
import hashlib
import os
import re

_TAG = re.compile(r'(<(?:script|link)\b[^>]*?\b(?:src|href)=")((?:\.\./|\./)*((?:javascripts|stylesheets)/[^"?#]+\.(?:js|css)))(")')
_hashes = {}


def _version(docs_dir, rel):
    if rel not in _hashes:
        path = os.path.join(docs_dir, rel)
        try:
            with open(path, "rb") as f:
                _hashes[rel] = hashlib.sha256(f.read()).hexdigest()[:10]
        except OSError:
            _hashes[rel] = None
    return _hashes[rel]


def on_pre_build(config):
    _hashes.clear()          # `mkdocs serve` rebuilds: pick up edited files


def on_post_page(output, page, config):
    def add(m):
        v = _version(config["docs_dir"], m.group(3))
        return m.group(0) if not v else m.group(1) + m.group(2) + "?v=" + v + m.group(4)
    return _TAG.sub(add, output)
