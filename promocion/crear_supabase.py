import pathlib, json, time, urllib.request, urllib.error, secrets, sys
sys.stdout.reconfigure(encoding="utf-8", errors="ignore")
home = pathlib.Path.home()
promo = home / "Desktop" / "PROMOCION_RAFAMATICO" / "promocion"
token = None
for cand in [home / "Desktop" / "supabase_token.txt", home / "AppData" / "Roaming" / "supabase" / "access-token.txt", home / ".supabase" / "access-token.txt"]:
    if cand.exists():
        token = cand.read_text(encoding="utf-8").strip()
        break
assert token, "Falta login de Supabase (corre: supabase login)"
def api(method, path, body=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request("https://api.supabase.com" + path, data=data, method=method,
        headers={"Authorization": "Bearer " + token, "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.status, json.loads(r.read().decode() or "{}")
st, orgs = api("GET", "/v1/organizations")
org_id = orgs[0]["id"]
print("organizacion OK")
dbpass = secrets.token_urlsafe(28)
(promo / "supabase_dbpass.txt").write_text(dbpass + "\n", encoding="utf-8")
st, proj = api("POST", "/v1/projects", {"name": "rafamatico", "organization_id": org_id, "db_pass": dbpass, "region": "sa-east-1", "plan": "free"})
ref = proj.get("id") or proj.get("ref")
print("proyecto creado:", ref, st)
for i in range(60):
    time.sleep(10)
    _, p2 = api("GET", f"/v1/projects/{ref}")
    status = str(p2.get("status", ""))
    print(f"esperando base... {status}")
    if "ACTIVE" in status:
        break
st, keys = api("GET", f"/v1/projects/{ref}/api-keys?reveal=true")
anon = ""
for k in keys:
    if k.get("name") in ("anon", "publishable"):
        anon = k.get("api_key", "")
        break
assert anon, "sin anon key"
sql = (promo / "supabase_sala.sql").read_text(encoding="utf-8-sig")
try:
    st, qres = api("POST", f"/v1/projects/{ref}/database/query", {"query": sql})
    print("SQL ejecutado:", st)
except urllib.error.HTTPError as e:
    print("SQL error (revisar):", e.code, e.read().decode(errors="ignore")[:300])
try:
    api("PATCH", f"/v1/projects/{ref}/config/auth", {"external_anonymous_users_enabled": True})
    print("auth anonimo habilitado")
except Exception as e:
    print("auth anonimo aviso:", e)
cfg = {"url": f"https://{ref}.supabase.co", "anon_key": anon, "ref": ref}
(promo / "supabase_config.json").write_text(json.dumps(cfg), encoding="utf-8")
print("SUPABASE_LISTO url=" + cfg["url"] + " anon_prefix=" + anon[:6])
