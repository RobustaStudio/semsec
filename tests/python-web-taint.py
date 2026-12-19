import os
import subprocess
import requests
from fastapi import APIRouter, Depends, FastAPI
from flask import Flask, send_file

api = FastAPI()
router = APIRouter()
app = Flask(__name__)


@api.get("/run")
def run(cmd: str):
    # ruleid: robusta-py-cmdi-taint
    os.system("ls " + cmd)


@router.get("/fetch")
async def fetch(url: str):
    # ruleid: robusta-py-ssrf-taint
    return requests.get(url).text


@router.post("/read")
async def read(path: str):
    # ruleid: robusta-py-pathtraver-taint
    return open(path).read()


@app.route("/file/<path:p>")
def download(p):
    # ruleid: robusta-py-pathtraver-taint
    return send_file(p)


@router.get("/user/{uid}")
async def user(uid: int, db=Depends(get_db)):
    # ok: robusta-py-cmdi-taint
    db.execute("select * from users where id = %s", (uid,))
    # ok: robusta-py-cmdi-taint
    subprocess.run(["ls", "-l"])


@celery.task
def job(cmd):
    # ok: robusta-py-cmdi-taint
    os.system(cmd)


# Parsing / resolving is not sanitizing (issue #11)
@router.get("/proxy")
async def proxy(url: str):
    # ruleid: robusta-py-ssrf-taint
    return requests.get(urllib.parse.urlparse(url).geturl()).text


@router.get("/proxy-ip")
async def proxy_ip(host: str):
    ipaddress.ip_address(host)
    # ruleid: robusta-py-ssrf-taint
    return requests.get("http://" + host).text


@router.get("/proxy-checked")
async def proxy_checked(url: str):
    if not is_allowed_url(url):
        raise HTTPException(400)
    # ok: robusta-py-ssrf-taint
    return requests.get(url).text


@router.get("/real")
async def real(path: str):
    # ruleid: robusta-py-pathtraver-taint
    return open(os.path.realpath("/data/" + path)).read()


@router.get("/real-checked")
async def real_checked(path: str):
    full = os.path.realpath("/data/" + path)
    if not full.startswith("/data/"):
        raise HTTPException(400)
    # ok: robusta-py-pathtraver-taint
    return open(full).read()


@router.get("/base")
async def base(path: str):
    # ok: robusta-py-pathtraver-taint
    return open(os.path.join("/data", os.path.basename(path))).read()
