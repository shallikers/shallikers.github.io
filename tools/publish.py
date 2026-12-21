#!/usr/bin/env python3
"""Publish parts of the ShalliGames site to GitHub Pages in one commit.

Usage:
    python3 tools/publish.py SITE_DIR PATH [PATH ...] [-m MESSAGE]

Each PATH is a file or folder inside SITE_DIR, such as `games/space-salvage`
or `index.html`. A PATH missing from SITE_DIR is deleted from the site. Use `.` for the whole site. For each PATH, the repository is made
to match the local copy exactly: new and changed files are added, and files that
are gone locally are deleted. Nothing outside the given paths is touched.

It takes a shallow clone into a scratch folder, mirrors the paths, makes one
commit and pushes it. GitHub Pages then puts it live within a minute or two.
"""
import argparse
import os
import shutil
import subprocess
import sys
import tempfile

URL = "https://github.com/shallikers/shallikers.github.io"
BRANCH = "main"


def run(cmd, cwd=None, check=True):
    res = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True)
    if check and res.returncode != 0:
        sys.exit(f"Failed: {' '.join(cmd)}\n{res.stdout}\n{res.stderr}")
    return res


def rebuild_index(repo):
    """games.json holds every game's label, so the arcade needs one request.
    Order comes from the existing games.json; new game folders go last."""
    import json
    path = os.path.join(repo, "games.json")
    order = []
    if os.path.exists(path):
        for g in json.load(open(path)).get("games", []):
            order.append(g if isinstance(g, str) else g.get("id"))
    base = os.path.join(repo, "games")
    found = sorted(d for d in os.listdir(base)
                   if os.path.isfile(os.path.join(base, d, "game.json"))) if os.path.isdir(base) else []
    ids = [i for i in order if i in found] + [i for i in found if i not in order]
    games = []
    for i in ids:
        meta = json.load(open(os.path.join(base, i, "game.json")))
        meta["id"] = i
        # A stamp of the cabinet picture itself, so phones fetch it again whenever it changes,
        # even when the version number does not.
        picture = os.path.join(base, i, "cabinet.jpg")
        if os.path.exists(picture):
            import hashlib
            meta["picture"] = hashlib.sha1(open(picture, "rb").read()).hexdigest()[:10]
        games.append(meta)
    with open(path, "w") as f:
        json.dump({"games": games}, f, indent=1)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("site")
    ap.add_argument("paths", nargs="+")
    ap.add_argument("-m", "--message", default="Update site")
    a = ap.parse_args()
    site = os.path.abspath(a.site)

    work = tempfile.mkdtemp(prefix="site-publish-")
    repo = os.path.join(work, "repo")
    run(["git", "clone", "--depth", "1", URL, repo])
    empty = run(["git", "rev-parse", "HEAD"], cwd=repo, check=False).returncode != 0
    if empty:
        run(["git", "checkout", "-b", BRANCH], cwd=repo)

    for rel in a.paths:
        rel = os.path.normpath(rel)
        src = os.path.join(site, rel)
        if not os.path.exists(src):
            # Gone locally: delete it from the site too.
            dst = os.path.join(repo, rel)
            if os.path.isdir(dst):
                shutil.rmtree(dst)
            elif os.path.exists(dst):
                os.remove(dst)
            continue
        if rel == ".":
            for name in os.listdir(repo):
                if name != ".git":
                    p = os.path.join(repo, name)
                    shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
            for name in os.listdir(site):
                s = os.path.join(site, name)
                d = os.path.join(repo, name)
                shutil.copytree(s, d) if os.path.isdir(s) else shutil.copy2(s, d)
        else:
            dst = os.path.join(repo, rel)
            if os.path.isdir(dst):
                shutil.rmtree(dst)
            elif os.path.exists(dst):
                os.remove(dst)
            os.makedirs(os.path.dirname(dst) or repo, exist_ok=True)
            shutil.copytree(src, dst) if os.path.isdir(src) else shutil.copy2(src, dst)

    rebuild_index(repo)
    run(["git", "add", "-A"], cwd=repo)
    if not run(["git", "status", "--porcelain"], cwd=repo).stdout.strip():
        print("Nothing changed.")
        return
    run(["git", "-c", "user.name=Claude", "-c", "user.email=noreply@anthropic.com",
         "commit", "-q", "-m", a.message], cwd=repo)
    run(["git", "-c", "push.negotiate=true", "push", "-q", "origin", BRANCH], cwd=repo)
    sha = run(["git", "rev-parse", "--short", "HEAD"], cwd=repo).stdout.strip()
    print(f"Published commit {sha}.")
    shutil.rmtree(work, ignore_errors=True)


if __name__ == "__main__":
    main()
