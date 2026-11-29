#!/usr/bin/env python3
"""Export one Chrome bookmark folder to a bookmarks HTML file that any browser can import.

Chrome's own "Export bookmarks" always saves every bookmark. This script reads Chrome's
profile "Bookmarks" file (JSON, read-only) and writes just the folder you name, including
its subfolders, in the standard Netscape bookmark format that Chrome, Edge, Firefox and
Safari import.

Usage:
    python3 export-bookmark-folder.py "Bookmarklets"                  # folder by name
    python3 export-bookmark-folder.py "Bookmarks bar/Dev/Bookmarklets" # or by path
    python3 export-bookmark-folder.py --list                          # show all folders
Options:
    -o FILE         output file (default: <folder name>.html)
    --bookmarks F   Chrome "Bookmarks" file (default: the Default profile for this OS)
"""
import argparse
import html
import json
import os
import sys
import time


def default_bookmarks_path():
    home = os.path.expanduser('~')
    if sys.platform == 'darwin':
        base = os.path.join(home, 'Library', 'Application Support', 'Google', 'Chrome')
    elif sys.platform.startswith('win'):
        base = os.path.join(os.environ.get('LOCALAPPDATA', ''), 'Google', 'Chrome', 'User Data')
    else:
        base = os.path.join(home, '.config', 'google-chrome')
    return os.path.join(base, 'Default', 'Bookmarks')


def folders(node, path):
    """Yield (path, node) for every folder under node, depth first."""
    for child in node.get('children', []):
        if child.get('type') == 'folder':
            child_path = path + '/' + child.get('name', '')
            yield child_path, child
            yield from folders(child, child_path)


def all_folders(data):
    for root in data.get('roots', {}).values():
        if isinstance(root, dict) and root.get('type') == 'folder':
            name = root.get('name', '')
            yield name, root
            yield from folders(root, name)


def unix_seconds(webkit_micros):
    # Chrome stores times as microseconds since 1601-01-01; the HTML format uses Unix seconds.
    try:
        return str(max(0, int(int(webkit_micros) / 1_000_000 - 11_644_473_600)))
    except (TypeError, ValueError):
        return str(int(time.time()))


def write_node(node, indent, out):
    pad = '    ' * indent
    if node.get('type') == 'folder':
        out.append(f'{pad}<DT><H3 ADD_DATE="{unix_seconds(node.get("date_added"))}">'
                   f'{html.escape(node.get("name", ""))}</H3>')
        out.append(f'{pad}<DL><p>')
        for child in node.get('children', []):
            write_node(child, indent + 1, out)
        out.append(f'{pad}</DL><p>')
    elif node.get('type') == 'url':
        out.append(f'{pad}<DT><A HREF="{html.escape(node.get("url", ""), quote=True)}" '
                   f'ADD_DATE="{unix_seconds(node.get("date_added"))}">{html.escape(node.get("name", ""))}</A>')


def main():
    ap = argparse.ArgumentParser(description='Export one Chrome bookmark folder to an importable HTML file.')
    ap.add_argument('folder', nargs='?', help='folder name, or a path such as "Bookmarks bar/Dev/Bookmarklets"')
    ap.add_argument('-o', '--output', help='output HTML file (default: <folder name>.html)')
    ap.add_argument('--bookmarks', default=default_bookmarks_path(), help='path to Chrome\'s "Bookmarks" file')
    ap.add_argument('--list', action='store_true', help='list every folder path and exit')
    args = ap.parse_args()

    try:
        with open(args.bookmarks, encoding='utf-8') as f:
            data = json.load(f)
    except FileNotFoundError:
        sys.exit(f'Bookmarks file not found: {args.bookmarks}\n'
                 'Use --bookmarks to point at it (another profile is e.g. "Profile 1/Bookmarks").')

    found = list(all_folders(data))
    if args.list or not args.folder:
        for path, node in found:
            print(f'{path}  ({len(node.get("children", []))} items)')
        return

    wanted = args.folder.strip('/')
    matches = [(p, n) for p, n in found if p == wanted] or \
              [(p, n) for p, n in found if p.rsplit('/', 1)[-1] == wanted]
    if not matches:
        sys.exit(f'No folder named "{wanted}". Run with --list to see folder paths.')
    if len(matches) > 1:
        sys.exit('More than one folder matches; give the full path:\n  ' + '\n  '.join(p for p, _ in matches))

    path, node = matches[0]
    out = ['<!DOCTYPE NETSCAPE-Bookmark-file-1>',
           '<!-- This is an automatically generated file.',
           '     It will be read and overwritten.',
           '     DO NOT EDIT! -->',
           '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
           '<TITLE>Bookmarks</TITLE>',
           '<H1>Bookmarks</H1>',
           '<DL><p>']
    write_node(node, 1, out)
    out.append('</DL><p>')

    output = args.output or (node.get('name') or 'bookmarks').replace('/', '_') + '.html'
    with open(output, 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(out) + '\n')
    count = sum(1 for line in out if '<A HREF=' in line)
    print(f'Wrote {count} bookmarks from "{path}" to {output}')


if __name__ == '__main__':
    main()
