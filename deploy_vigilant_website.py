"""
deploy_vigilant_website.py
Sovereign deploy script for www.vigilantitsolution.com on the Hetzner VPS.
Based on the established sovereign deploy pattern from Miracle OS.

Usage:
    python deploy_vigilant_website.py build    -- just build locally
    python deploy_vigilant_website.py deploy   -- build + upload + start PM2
    python deploy_vigilant_website.py restart  -- restart PM2 only (no upload)
    python deploy_vigilant_website.py logs     -- tail PM2 logs
"""

import os
import sys
import subprocess
import tarfile
import time
import paramiko

# Reconfigure stdout to support unicode/emojis in Windows console
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

# ─── CONFIGURATION ──────────────────────────────────────────────────────────
VPS_HOST     = "23.88.50.87"
VPS_USER     = "root"
VPS_PASS     = "NdRbWqkTuUMf"
VPS_KEY_PATH = os.path.expanduser("~/.ssh/miracle_os_key")

LOCAL_SITE   = os.path.join(os.path.dirname(__file__))          # this file is in vigilantitsolution.com/
REMOTE_ROOT  = "/home/vigilantitsolution-www/htdocs/vigilantitsolution.com"
REMOTE_LOGS  = "/home/vigilantitsolution-www/logs"
PM2_NAME     = "vigilant-website"
PORT         = 3001

TAR_NAME     = "vigilant_website_deploy.tar.gz"
TAR_LOCAL    = os.path.join(os.path.expanduser("~"), TAR_NAME)  # temp in home dir
TAR_REMOTE   = f"/tmp/{TAR_NAME}"

# Files/folders to exclude from the tar
EXCLUDE = {".next/cache", ".next/trace", ".next/dev", "node_modules",
           "out", ".git", "*.zip", "*.tar.gz", "scratch", ".env.local"}

def log(msg): print(f"[{time.strftime('%H:%M:%S')}] {msg}")

def get_ssh():
    """Open SSH connection — try key types first, password fallback."""
    client = paramiko.SSHClient()
    client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    
    # Try keys
    for loader in [paramiko.Ed25519Key, paramiko.RSAKey, paramiko.ECDSAKey]:
        try:
            pkey = loader.from_private_key_file(VPS_KEY_PATH)
            client.connect(VPS_HOST, username=VPS_USER, pkey=pkey, timeout=30)
            log("[OK] SSH connected (key)")
            return client
        except Exception:
            continue
            
    # Try password fallback
    try:
        client.connect(VPS_HOST, username=VPS_USER, password=VPS_PASS, timeout=30)
        log("[OK] SSH connected (password)")
        return client
    except Exception as e:
        log(f"[ERR] SSH failed: {e}")
        sys.exit(1)

def run_ssh(client, cmd):
    log(f"VPS$ {cmd}")
    _, stdout, stderr = client.exec_command(cmd)
    out = stdout.read().decode("utf-8", errors="replace").strip()
    err = stderr.read().decode("utf-8", errors="replace").strip()
    if out: print(out)
    if err: print(f"  stderr: {err}")
    return out

def build():
    log("Building Next.js production bundle...")
    result = subprocess.run(["npm", "run", "build"], cwd=LOCAL_SITE, shell=True)
    if result.returncode != 0:
        log("[ERR] Build failed!")
        sys.exit(1)
    log("[OK] Build complete")

def make_tar():
    log(f"Packing tar.gz -> {TAR_LOCAL}")
    def should_exclude(name):
        for ex in EXCLUDE:
            if ex.startswith("*"):
                if name.endswith(ex[1:]): return True
            elif ex in name:
                return True
        return False

    with tarfile.open(TAR_LOCAL, "w:gz") as tar:
        for item in os.listdir(LOCAL_SITE):
            full = os.path.join(LOCAL_SITE, item)
            if should_exclude(item):
                log(f"  Skip: {item}")
                continue
            tar.add(full, arcname=item)
    size_mb = round(os.path.getsize(TAR_LOCAL) / 1024 / 1024, 1)
    log(f"[OK] tar.gz ready: {size_mb} MB")

def upload(client):
    log(f"Uploading {TAR_NAME} to VPS /tmp/ ...")
    sftp = client.open_sftp()
    sftp.put(TAR_LOCAL, TAR_REMOTE)
    sftp.close()
    log("[OK] Upload complete")

def deploy_on_vps(client):
    # Ensure dirs exist
    run_ssh(client, f"mkdir -p {REMOTE_ROOT} {REMOTE_LOGS}/nginx")
    # Extract
    run_ssh(client, f"tar -xzf {TAR_REMOTE} -C {REMOTE_ROOT}")
    # Fix permissions
    run_ssh(client, f"chown -R root:root {REMOTE_ROOT} && chmod -R 755 {REMOTE_ROOT}/node_modules/.bin 2>/dev/null || true")
    # Install production deps
    run_ssh(client, f"cd {REMOTE_ROOT} && npm install --production --prefer-offline 2>&1 | tail -5")
    # PM2 — stop old, start new
    run_ssh(client, f"pm2 delete {PM2_NAME} 2>/dev/null; pm2 start {REMOTE_ROOT}/ecosystem.config.js --only {PM2_NAME} && pm2 save")
    log("[OK] PM2 started")

def upload_nginx(client):
    """Upload the nginx config and reload."""
    local_conf = os.path.join(LOCAL_SITE, "nginx_vigilant_website.conf")
    remote_conf = f"/etc/nginx/conf.d/vigilant-website.conf"
    sftp = client.open_sftp()
    sftp.put(local_conf, remote_conf)
    sftp.close()
    log("[OK] nginx config uploaded")
    run_ssh(client, "nginx -t && systemctl reload nginx")
    log("[OK] Nginx reloaded")

def tail_logs(client):
    run_ssh(client, f"pm2 logs {PM2_NAME} --lines 50 --nostream")

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "deploy"

    if cmd == "build":
        build()

    elif cmd == "deploy":
        # build()
        make_tar()
        client = get_ssh()
        upload(client)
        deploy_on_vps(client)
        upload_nginx(client)
        # Verify
        out = run_ssh(client, f"curl -s -o /dev/null -w '%{{http_code}}' http://localhost:{PORT}/")
        log(f"Health check port {PORT}: HTTP {out}")
        client.close()
        log("=== DEPLOYMENT COMPLETE ===")
        log(f"Site running at: https://www.vigilantitsolution.com")

    elif cmd == "restart":
        client = get_ssh()
        run_ssh(client, f"pm2 restart {PM2_NAME} && pm2 save")
        client.close()

    elif cmd == "logs":
        client = get_ssh()
        tail_logs(client)
        client.close()

    else:
        print(f"Unknown command: {cmd}")
        print("Usage: python deploy_vigilant_website.py [build|deploy|restart|logs]")
