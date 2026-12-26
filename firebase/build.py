#!/usr/bin/env python3
"""把 ../allfreedom 複製成 Firebase 測試版（firebase/public）。
只讀取 allfreedom，不修改它。執行：python firebase/build.py"""
import re, shutil, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC, OUT = HERE.parent / "allfreedom", HERE / "public"
OLD = "https://angie26501-lgtm.github.io/business/allfreedom/"
LINE = "https://lin.ee/oOvyuwU"
SKIP_EXT = {".mp4"}                 # 影片留在 GitHub 播放，不占 Firebase 流量
SKIP_NAME = {".gitignore", "CNAME"}

NOTICE = """function lineNotice(){if(document.getElementById('fb-line-notice'))return;var d=document.createElement('div');d.id='fb-line-notice';d.setAttribute('role','status');
 d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;max-width:560px;margin:auto;background:#fffdf7;color:#173e46;border:2px solid #06a94d;border-radius:14px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.2);font:16px/1.6 sans-serif';
 d.innerHTML='<b>線上送出目前暫停，資料沒有送出</b><br>請改用 LINE 傳給芸琪，會由本人回覆。<br><a href="%s" target="_blank" rel="noopener" style="display:inline-block;margin-top:8px;background:#06a94d;color:#fff;padding:9px 18px;border-radius:99px;text-decoration:none">私訊芸琪（LINE）</a> <button type="button" style="margin-left:8px;padding:9px 14px;border:0;background:none;color:#173e46;font:inherit;cursor:pointer">關閉</button>';
 d.querySelector('button').onclick=function(){d.remove()};document.body.appendChild(d)}
""" % LINE

def sub1(s, old, new, name):
    if s.count(old) != 1:
        sys.exit(f"停止：{name} 的內容和預期不同，請先檢查。")
    return s.replace(old, new)

def main():
    if not SRC.is_dir():
        sys.exit("找不到 allfreedom 資料夾")
    if OUT.exists():
        shutil.rmtree(OUT)
    n = size = 0
    skipped = []
    for f in sorted(SRC.rglob("*")):
        if not f.is_file():
            continue
        rel = f.relative_to(SRC)
        if f.suffix.lower() in SKIP_EXT or f.name in SKIP_NAME:
            skipped.append(rel); continue
        dst = OUT / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        if f.suffix.lower() == ".html":
            s = f.read_text(encoding="utf-8")
            # 站內連結改成留在測試站；canonical、og 先不動
            s = re.sub(r'(<a\b[^>]*?\bhref=")' + re.escape(OLD), r"\1/", s)
            if rel.as_posix() == "adventure/index.html":
                s = s.replace('"vid/', f'"{OLD}adventure/vid/').replace('"vid_v2/', f'"{OLD}adventure/vid_v2/')
            dst.write_text(s, encoding="utf-8")
        elif rel.as_posix() == "offline/shim.js":
            s = f.read_text(encoding="utf-8")
            s = sub1(s, "var of=window.fetch;", NOTICE + "var of=window.fetch;", "shim.js")
            s = sub1(s, " if(!/^https?:/.test(s)||", " if(/^\\/?api\\//.test(s)){var m=String(o&&o.method||'GET').toUpperCase();if(m!=='GET')lineNotice();return Promise.reject(new Error('線上送出目前暫停，請改用 LINE 傳給芸琪'))}\n if(!/^https?:/.test(s)||", "shim.js")
            dst.write_text(s, encoding="utf-8")
        else:
            shutil.copyfile(f, dst)
        n += 1; size += dst.stat().st_size
    (OUT / "robots.txt").write_text("User-agent: *\nDisallow: /\n", encoding="utf-8")
    (OUT / "404.html").write_text("""<!doctype html><html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>找不到這一頁｜財顧芸</title></head><body style="font:18px/1.8 sans-serif;background:#fbf8f1;color:#173e46;text-align:center;padding:15vh 20px"><h1>找不到這一頁</h1><p>網址可能搬家了，從首頁再找找看。</p><p><a href="/">回財顧芸首頁</a>　<a href="%s">私訊芸琪（LINE）</a></p></body></html>""" % LINE, encoding="utf-8")
    bad = [p for p in OUT.rglob("*") if re.search(r"(^\.env|yl-(admin|member)|serviceaccount)", p.name, re.I)]
    if bad:
        sys.exit(f"停止：發現不該發布的檔案 {bad}")
    print(f"完成：{n} 個檔案，{size/1e6:.1f} MB；排除 {len(skipped)} 個檔案")

if __name__ == "__main__":
    main()
