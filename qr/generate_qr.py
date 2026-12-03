#!/usr/bin/env python3
"""Generate one QR PNG per driver-center page, and refresh qr/print.html.

The QR encodes the live GitHub Pages URL. Reprint a QR only when that URL
changes. Editing the words in assets/content.js does not require a new QR.

Usage (from the repo root or from qr/):
  pip install "qrcode[pil]"
  python3 qr/generate_qr.py
"""

from pathlib import Path
import sys

try:
    import qrcode
    from qrcode.constants import ERROR_CORRECT_H
except ImportError:
    sys.exit('Install the generator first: pip install "qrcode[pil]"')

BASE = "https://del-express.github.io/del-driver-center"
OUT = Path(__file__).resolve().parent

# filename, URL path ("" = site root), English posting spot, Chinese spot, page name
PAGES = [
    ("index.html", "", "Entrance", "入口", "Driver Center home"),
    ("pickup.html", "pickup.html", "Pickup Area", "取货区", "Package Pickup"),
    ("returns.html", "returns.html", "Return Area", "退货区", "Package Returns"),
    ("pod.html", "pod.html", "POD Photo Board", "POD 照片板", "Delivery & POD"),
    ("missing.html", "missing.html", "Manager Desk", "经理处", "Missing / Wrong Package"),
    ("unable-to-finish.html", "unable-to-finish.html", "Dispatch Board", "调度处", "Unable to Finish Route"),
    ("payment.html", "payment.html", "Payment Desk", "工资处", "Payment & Schedule"),
    ("support.html", "support.html", "Support Board", "司机支持", "Contact Driver Support"),
    ("signoff.html", "signoff.html", "Sign-off Desk", "签字台", "Sign-off and exit code"),
    ("reprint.html", "reprint.html", "Reprint Box", "重印处", "Reprint"),
    ("onboarding.html", "onboarding.html", "Onboarding Desk", "新人培训台", "New driver onboarding"),
]


def page_url(path):
    if not path:
        return BASE + "/"
    return BASE + "/" + path


def short_url(path):
    host = "del-express.github.io/del-driver-center"
    if not path:
        return host + "/"
    return host + "/" + path


def write_png(url, dest):
    qr = qrcode.QRCode(
        error_correction=ERROR_CORRECT_H,
        box_size=12,
        border=2,
    )
    qr.add_data(url)
    qr.make(fit=True)
    img = qr.make_image(fill_color="#0D111C", back_color="white").convert("RGB")
    img.save(dest)


def write_print_html():
    cards = []
    for filename, path, spot, spot_zh, title in PAGES:
        png = filename.replace(".html", "") + ".png"
        cards.append(
            f"""<article class="card">
        <p class="spot">{spot}</p>
        <p class="spot-zh">{spot_zh}</p>
        <p class="title">{title}</p>
        <img src="{png}" alt="QR code for {spot}">
        <p class="url">{short_url(path)}</p>
      </article>"""
        )
    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>DEL × SpeedX FAY — QR posting sheet</title>
  <style>
    :root {{ color-scheme: light; }}
    * {{ box-sizing: border-box; }}
    body {{
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: #0d111c;
      background: #eef1f4;
    }}
    .wrap {{ max-width: 980px; margin: 0 auto; padding: 24px 16px 48px; }}
    h1 {{ margin: 0 0 8px; font-size: 1.6rem; letter-spacing: -0.03em; }}
    .lead {{ margin: 0 0 16px; color: #3e5566; line-height: 1.4; }}
    .print-btn {{
      appearance: none; border: 0; background: #1aa3ff; color: #0d111c;
      font: inherit; font-weight: 800; min-height: 48px; padding: 10px 18px;
      border-radius: 12px; cursor: pointer; margin-bottom: 18px;
    }}
    .grid {{
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }}
    .card {{
      background: #fff;
      border: 1px solid #e3e6eb;
      border-radius: 16px;
      padding: 14px 14px 12px;
      text-align: center;
      page-break-inside: avoid;
      break-inside: avoid;
    }}
    .spot {{ margin: 0; font-size: 1.25rem; font-weight: 800; letter-spacing: -0.02em; }}
    .spot-zh {{ margin: 2px 0 0; font-size: 1rem; font-weight: 700; color: #3e5566; }}
    .title {{ margin: 4px 0 8px; color: #5c6770; font-size: 0.92rem; }}
    img {{ width: 210px; height: 210px; }}
    .url {{
      margin: 8px 0 0;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 0.78rem;
      line-height: 1.35;
      word-break: break-all;
    }}
    @media (max-width: 720px) {{
      .grid {{ grid-template-columns: 1fr; }}
    }}
    @media print {{
      body {{ background: #fff; }}
      .wrap {{ max-width: none; padding: 0; }}
      .print-btn, .lead {{ display: none; }}
      h1 {{ font-size: 16pt; }}
      .grid {{ gap: 10px; }}
      .card {{ border-color: #ccc; box-shadow: none; }}
      img {{ width: 1.7in; height: 1.7in; }}
      @page {{ size: letter; margin: 0.45in; }}
    }}
  </style>
</head>
<body>
  <div class="wrap">
    <h1>DEL × SpeedX FAY — QR posting sheet</h1>
    <p class="lead">Post each code at the labeled spot. The link stays the same when the words on the page change, so you do not reprint for a text edit. Reprint only if a page URL changes, then run <code>python3 qr/generate_qr.py</code>.</p>
    <button class="print-btn" type="button" onclick="window.print()">Print this sheet</button>
    <div class="grid">
      {"".join(cards)}
    </div>
  </div>
</body>
</html>
"""
    (OUT / "print.html").write_text(html, encoding="utf-8")


def main():
    for filename, path, _spot, _zh, _title in PAGES:
        url = page_url(path)
        dest = OUT / (filename.replace(".html", "") + ".png")
        write_png(url, dest)
        print(f"{dest.name}  {url}")
    write_print_html()
    print("print.html")


if __name__ == "__main__":
    main()
