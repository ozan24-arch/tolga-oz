"""Site data updates, run by GitHub Actions.
  update.py columns  -> new newspaper columns into posts.json, from the author page
  update.py scholar  -> scholar.json from SerpApi (SERPAPI_KEY)
  update.py wos      -> wos.json from the Web of Science Starter API (WOS_API_KEY)
  update.py post     -> add one entry to posts.json (POST_URL, POST_TYPE, POST_TITLE, POST_DATE)
"""
import datetime, json, os, re, sys, time, urllib.parse, urllib.request

SCHOLAR_ID = "927c7voAAAAJ"
RESEARCHER_ID = "HHZ-5241-2022"
AUTHOR_PAGE = "https://www.kibristurk.com/doc-dr-tolga-oz"

env = lambda k: os.environ.get(k, "").strip()

def save(path, data):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write("\n")

def columns():
    req = urllib.request.Request(AUTHOR_PAGE, headers={"User-Agent": "Mozilla/5.0 (compatible; site-updater/1.0)"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            page = r.read().decode("utf-8")
    except Exception as e:
        sys.exit(f"Author page request failed: {type(e).__name__}")
    found = []
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', page, re.S):
        try:
            d = json.loads(block)
        except ValueError:
            continue
        if isinstance(d, dict) and d.get("@type") == "ProfilePage":
            found = [a for a in d.get("hasPart", []) if a.get("@type") == "Article"]
    if not found:
        sys.exit("No columns found, the author page layout may have changed")
    with open("posts.json", encoding="utf-8") as f:
        posts = json.load(f)
    known = {p["url"] for p in posts}
    new = [{"url": a["url"], "type": "column", "title": " ".join(a["headline"].split()),
            "date": a["datePublished"][:10], "source": "Kıbrıs Türk"}
           for a in found if a["url"].startswith("https://www.kibristurk.com/") and a["url"] not in known]
    print(f"{len(found)} columns on the page, {len(new)} new")
    if new:
        save("posts.json", sorted(new + posts, key=lambda p: p.get("date", ""), reverse=True))

def scholar():
    if not env("SERPAPI_KEY"):
        print("SERPAPI_KEY is not set, skipping")
        return
    q = urllib.parse.urlencode({"engine": "google_scholar_author", "hl": "en", "num": 100,
                                "author_id": SCHOLAR_ID, "api_key": env("SERPAPI_KEY")})
    try:
        with urllib.request.urlopen("https://serpapi.com/search.json?" + q, timeout=60) as r:
            d = json.load(r)
    except Exception as e:
        sys.exit(f"SerpApi request failed: {type(e).__name__}")
    row = {k: v for part in d.get("cited_by", {}).get("table", []) for k, v in part.items()}
    n = row.get("citations", {}).get("all")
    if not isinstance(n, int) or n <= 0:
        sys.exit("No citation count in the response, keeping the old value")
    articles = [{"title": " ".join(a["title"].split()), "year": str(a.get("year") or ""),
                 "venue": a.get("publication") or "", "cites": (a.get("cited_by") or {}).get("value") or 0,
                 "url": a.get("link") or ""} for a in d.get("articles", []) if a.get("title")]
    if not articles:
        sys.exit("No articles in the response, keeping the old list")
    articles.sort(key=lambda a: (-a["cites"], -int(a["year"] or 0), a["title"]))
    print(f"{n} citations, {len(articles)} articles")
    save("scholar.json", {"citations": n, "h_index": row.get("h_index", {}).get("all"), "articles": articles})

def wos():
    if not env("WOS_API_KEY"):
        print("WOS_API_KEY is not set, skipping")
        return
    hits, page, total = [], 1, None
    while total is None or (len(hits) < total and page <= 10):
        q = urllib.parse.urlencode({"db": "WOS", "q": f"AI=({RESEARCHER_ID})", "limit": 50, "page": page})
        req = urllib.request.Request("https://api.clarivate.com/apis/wos-starter/v1/documents?" + q,
                                     headers={"X-ApiKey": env("WOS_API_KEY"), "Accept": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                d = json.load(r)
        except Exception as e:
            sys.exit(f"Web of Science request failed: {type(e).__name__} {getattr(e, 'code', '')}")
        total = d.get("metadata", {}).get("total", 0)
        got = d.get("hits") or []
        if not got:
            break
        hits += got
        page += 1
        time.sleep(1.5)
    docs = []
    for h in hits:
        s = h.get("source") or {}
        if not h.get("title"):
            continue
        docs.append({"title": " ".join(re.sub(r"<[^>]+>", "", h["title"]).split()),
                     "year": str(s.get("publishYear") or ""), "venue": s.get("sourceTitle") or "",
                     "doi": ((h.get("identifiers") or {}).get("doi") or "").lower(),
                     "url": "https://www.webofscience.com/wos/woscc/full-record/" + h["uid"]})
    if not docs:
        sys.exit("No documents in the response, keeping the old list")
    docs.sort(key=lambda a: (-int(a["year"] or 0), a["title"]))
    print(f"{len(docs)} Web of Science documents")
    save("wos.json", docs)

def post():
    url = env("POST_URL")
    if not re.match(r"https://[^\s\"<>]+$", url):
        sys.exit("The link must start with https://")
    date = env("POST_DATE")
    if date:
        datetime.date.fromisoformat(date)
    with open("posts.json", encoding="utf-8") as f:
        posts = json.load(f)
    if any(p["url"] == url for p in posts):
        print("Already listed")
        return
    p = {"url": url, "type": env("POST_TYPE") or "post"}
    if env("POST_TITLE"): p["title"] = env("POST_TITLE")
    if date: p["date"] = date
    save("posts.json", [p] + posts)

{"columns": columns, "scholar": scholar, "wos": wos, "post": post}[sys.argv[1]]()
