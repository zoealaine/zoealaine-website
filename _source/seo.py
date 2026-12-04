import json
BASE = "https://zoealaine.com"
PERSON = {"@type": "Person", "@id": BASE + "/#zoe", "name": "Zoë Alaine", "url": BASE + "/",
  "image": BASE + "/img/zoe-portrait.jpg", "email": "mailto:hello@zoealaine.com",
  "jobTitle": "Somatic practitioner and systems consultant",
  "description": "Zoë Alaine uses systems, somatics, and stories to help people get more of the right things done, befriend themselves, and tell the truth.",
  "address": {"@type": "PostalAddress", "addressLocality": "Austin", "addressRegion": "TX", "addressCountry": "US"},
  "hasCredential": {"@type": "EducationalOccupationalCredential", "credentialCategory": "degree", "name": "Degree in Kinesiology"},
  "knowsAbout": ["Somatic parts work", "Behavior change", "Personal systems", "Kinesiology", "Systems theory"],
  "sameAs": ["https://www.instagram.com/zoe.alaine", "https://zoealaine.substack.com/", "https://howhumanofyou.com"]}
REF = {"@id": BASE + "/#zoe"}
SEO = {
 "index.html": dict(path="/", img="home",
   desc="Somatic practitioner and systems nerd in Austin, Texas. Group programs and private work for people in the messy middle of a transition or a comeback.",
   suggest="Zoë Alaine · Somatics, systems & stories",
   ld=[PERSON, {"@type": "WebSite", "@id": BASE + "/#site", "url": BASE + "/", "name": "Zoë Alaine", "publisher": REF}]),
 "capacity.html": dict(path="/capacity", img="capacity",
   desc="A 6-week group program of quests to tell the truth, get things done, and build capacity for what life is asking you to hold. Next round starts January 10.",
   suggest="Capacity · A 6-week group program · Zoë Alaine",
   ld=[{"@type": "Course", "name": "Capacity", "url": BASE + "/capacity",
     "description": "A 6-week group program where you go on quests to tell the truth, get things done, and reconnect to the part of you that knows, decides, and acts.",
     "provider": REF, "inLanguage": "en",
     "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "online", "startDate": "2027-01-10", "courseWorkload": "P6W", "instructor": REF},
     "offers": {"@type": "Offer", "price": "425", "priceCurrency": "USD", "priceValidUntil": "2027-01-03", "category": "Paid", "url": BASE + "/capacity#pricing"}}]),
 "wild-order.html": dict(path="/wild-order", img="wild-order",
   desc="Systems and structure for feral creatives who want to be free and functional. Group sessions and 1:1s to get your life admin, money, and home in order.",
   suggest="Wild Order · Group program + 1:1 calls · Zoë Alaine",
   ld=[{"@type": "Course", "name": "Wild Order", "url": BASE + "/wild-order",
     "description": "A group program with weekly workshops and private 1:1 calls to get your life admin and systems in order.",
     "provider": REF, "inLanguage": "en",
     "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "online", "instructor": REF},
     "offers": {"@type": "Offer", "price": "1200", "priceCurrency": "USD", "category": "Paid"}}]),
 "consulting.html": dict(path="/consulting", img="consulting",
   desc="Private work with Zoë Alaine: Somatic Parts Work at $700 or $1,300 a month, or a single $150 call, plus the GYST Day ($700) on Zoom or in Austin.",
   suggest="Consulting · Somatic Parts Work & GYST Day · Zoë Alaine",
   ld=[{"@type": "Service", "name": "Somatic Parts Work", "url": BASE + "/consulting", "provider": REF, "serviceType": "Somatic parts work sessions",
     "areaServed": "Worldwide (online)", "description": "Private 1:1 support on Zoom blending parts work, behavioral design and somatic tools. Monthly support or single calls.",
     "offers": [{"@type": "Offer", "name": "Weekly 90-minute sessions (monthly)", "price": "700", "priceCurrency": "USD"}, {"@type": "Offer", "name": "Weekly sessions plus digital access all week, follow-through and ongoing systems and operational support (monthly)", "price": "1300", "priceCurrency": "USD"}, {"@type": "Offer", "name": "Single 60-minute call", "price": "150", "priceCurrency": "USD"}]},
     {"@type": "Service", "name": "GYST Day", "url": BASE + "/consulting", "provider": REF, "serviceType": "Personal systems and organizing day",
     "areaServed": ["Worldwide (online)", {"@type": "City", "name": "Austin, Texas"}], "description": "A full-day private session, done-with-you: inventory, triage, digital and physical cleanse, one rhythm, and a written handoff.",
     "offers": {"@type": "Offer", "price": "700", "priceCurrency": "USD"}}]),
 "about.html": dict(path="/about", img="about",
   desc="I use systems, somatics, and stories to make hard games fun to play. Former kinesiologist and chronic pain specialist. Official and unofficial credentials.",
   suggest="About Zoë Alaine · Somatic practitioner & systems nerd",
   ld=[{"@type": "AboutPage", "url": BASE + "/about", "mainEntity": PERSON}]),
 "contact.html": dict(path="/contact", img="contact",
   desc="Book a free 30-minute call with Zoë Alaine to figure out which way to go, or send a note. Based in Austin, Texas, working with people everywhere on Zoom.",
   suggest="Contact & booking · Zoë Alaine",
   ld=[{"@type": "ContactPage", "url": BASE + "/contact", "about": REF}]),
}
def head(out, title):
    s = SEO.get(out)
    if not s: return ""
    url = BASE + s["path"]; img = f"{BASE}/og/{s['img']}.jpg"
    from html import escape as e
    ld = {"@context": "https://schema.org", "@graph": s["ld"]}
    return f"""<meta name="description" content="{e(s['desc'])}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Zoë Alaine">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(s['desc'])}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{img}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>"""
