"""What this package copies from orgwarrior: docs/keys.md's table, the CSS's themes."""

import re
from importlib.resources import files
from pathlib import Path

from orgwarrior import keymap, themes


def test_readme_table_is_the_tables():
    """docs/keys.md's list of actions is keymap.readme_table()'s, as printed."""
    readme = (Path(__file__).parents[1] / "docs/keys.md").read_text()
    shown = readme.split("<!-- keys: python -m orgwarrior.keymap prints this table -->\n")[1].split("\n<!-- /keys -->")[0]
    assert shown == keymap.readme_table(), "run python -m orgwarrior.keymap and paste it into docs/keys.md"


def test_themes_are_orgwarriors():
    css = (files("orgwarrior_web") / "static/style.css").read_text()
    found = {m[1]: dict(re.findall(r"--(\w+):\s*(#[0-9a-f]{6})", m[2]))
             for m in re.finditer(r'data-theme="([\w-]+)"\]\s*\{([^}]*)\}', css)}
    assert found == themes.THEMES
