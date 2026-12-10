import os, re, html
from seo import head as seohead, SEO
ROOT = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(ROOT, "site")
PAGES = os.path.join(ROOT, "pages")

NAV = [("about.html", "About"), ("capacity.html", "Capacity"), ("consulting.html", "Consulting"), ("contact.html", "Contact")]

FONTS = """<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Momo+Trust+Sans:wght@400;600&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@500&display=swap">
<link rel="stylesheet" href="site.css">"""

def header(active):
    links = "".join(f'<a href="{h}"{" aria-current=\"page\"" if h == active else ""}>{t}</a>' for h, t in NAV)
    return f"""<header class="bar">
  <div class="wrap">
    <a class="brand" href="index.html">zoë alaine</a>
    <nav class="links mono" aria-label="Main">{links}</nav>
    <div class="cta">{'' if active == "capacity.html" else '<a class="btn mono mobjoin" href="capacity.html">Join Capacity ↗</a>'}<button class="menu-t" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Menu"><span></span><span></span></button></div>
  </div>
  <nav class="mnav mono" id="mnav" aria-label="Mobile">{'<a href="index.html"' + (' aria-current="page"' if active == "" else '') + '>Home</a>'}{links}</nav>
</header>"""

FOOTER = """<footer>
  <div class="wrap">
    <div><a class="brand" href="index.html">zoë alaine</a><span class="mail">hello@zoealaine.com</span></div>
    <nav class="mono" aria-label="Site"><a href="index.html">Home</a><a href="about.html">About</a><a href="capacity.html">Capacity</a><a href="consulting.html">Consulting</a><a href="contact.html">Contact &amp; booking</a></nav>
    <nav class="mono" aria-label="Elsewhere"><a href="https://www.instagram.com/zoe.alaine">Instagram</a><a href="https://zoealaine.substack.com/">Substack</a><a href="https://howhumanofyou.com">Merch</a></nav>
  </div>
  <div class="wrap fcred"><p class="mono">Photos by Matt Stomper &amp; Kimberly Mufferi</p></div>
</footer>
<div class="palpick mono" aria-label="Colour options (draft only)"><span class="pl">Colours</span><button type="button" data-p="tile" title="Current green" style="--a:#b9cd7e;--b:#8a2435"></button><button type="button" data-p="brass" title="Brass" style="--a:#c9a24a;--b:#7a2a1f"></button><button type="button" data-p="rust" title="Rust" style="--a:#c8643b;--b:#e09a72"></button><button type="button" data-p="butter" title="Butter &amp; cocoa" style="--a:#f9fab9;--b:#3d1c0c"></button><span class="pn"></span></div><div class="sample"><div class="wrap">Draft rebuild for review. Checkout buttons and the contact form aren't connected yet. <a href="seo.html" style="color:inherit">Search &amp; sharing preview</a> · <a href="lab.html" style="color:inherit"><b>Section experiments</b></a> · <a href="404.html" style="color:inherit">404 page</a> · <a href="email-signup.html" style="color:inherit">Email confirmed page</a> · <a href="wild-order-terms.html" style="color:inherit">Wild Order terms</a> · <a href="capacity-terms.html" style="color:inherit">Capacity terms</a></div></div>"""

def boldness(primary=("capacity.html#pricing", "Join the quest"), secondary=("contact.html", "Book a free call")):
    return f"""<section class="boldness" data-parallax>
  <div class="pbg" aria-hidden="true"><img src="img/knife-tights.jpg" alt=""></div>
  <div class="wrap">
    <h2>May you borrow my boldness<br> just long enough to realize<br> it was always your own,<br> just waiting.</h2>
    {f'<div class="acts"><a class="fbtn" href="{primary[0]}">{primary[1]}</a></div>' if primary else ''}
  </div>
</section>"""

PAGESPEC = [
    ("index.html", "home.html", "Zoë Alaine", ""),
    ("capacity.html", "capacity.html", "Capacity · Zoë Alaine", "capacity.html"),
    ("consulting.html", "consulting.html", "Consulting · Zoë Alaine", "consulting.html"),
    ("wild-order.html", "wild-order.html", "Wild Order · Zoë Alaine", "wild-order.html"),
    ("about.html", "about.html", "About · Zoë Alaine", "about.html"),
    ("contact.html", "contact.html", "Contact & booking · Zoë Alaine", "contact.html"),
    ("wild-order-terms.html", "wild-order-terms.html", "Wild Order terms · Zoë Alaine", "wild-order.html"),
    ("capacity-terms.html", "capacity-terms.html", "Capacity terms · Zoë Alaine", "capacity.html"),
    ("404.html", "404.html", "Page not found · Zoë Alaine", ""),
    ("email-signup.html", "email-signup.html", "Thanks for confirming · Zoë Alaine", ""),
    ("lab.html", "lab.html", "Section experiments · Zoë Alaine", ""),
    ("gyst-day.html", "gyst-day.html", "GYST Day · Zoë Alaine", "consulting.html"),
]

built = []
for out, frag, title, active in PAGESPEC:
    p = os.path.join(PAGES, frag)
    if not os.path.exists(p):
        continue
    body = open(p).read()
    body = body.replace("@@BOLDNESS@@", boldness() if out == "capacity.html" else boldness(None))
    body = body.replace("@@BOLDNESS_WO@@", boldness(("https://tidycal.com/zoealaine/free-connection-call", "Book a free call"), ("capacity.html", "See Capacity")))
    inner = f"""{header(active)}
{body}
{FOOTER}
<script src="site.js"></script>"""
    if out == "index.html":
        doc = f"""<title>{title}</title>
{seohead(out, title)}{"<meta name=\"robots\" content=\"noindex\">" if out in ("404.html","email-signup.html","lab.html") else ""}
<meta name="claude:viewport-fit-sides" content="cover">
{FONTS}
{inner}"""
    else:
        doc = f"""<!doctype html>
<html lang="en" data-pal="brass"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
{seohead(out, title)}{"<meta name=\"robots\" content=\"noindex\">" if out in ("404.html","email-signup.html","lab.html") else ""}
{FONTS}
</head><body>
{inner}
</body></html>"""
    doc = doc.replace('class="btn mono" href="contact.html"', 'class="btn mono" href="https://tidycal.com/zoealaine/free-connection-call"').replace('class="btn ghost mono" href="contact.html"', 'class="btn ghost mono" href="https://tidycal.com/zoealaine/free-connection-call"')
    open(os.path.join(SITE, out), "w").write(doc)
    built.append(out)
print("built", built)
