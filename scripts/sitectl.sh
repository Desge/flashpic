#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
RUNTIME_DIR="$ROOT_DIR/.runtime"
DIST_DIR="$ROOT_DIR/dist"
PID_FILE="$RUNTIME_DIR/flashpic-preview.pid"
PORT_FILE="$RUNTIME_DIR/flashpic-preview.port"
LOG_FILE="$RUNTIME_DIR/flashpic-preview.log"
DEFAULT_PORT="${FLASHPIC_PORT:-4173}"

usage() {
  cat <<'EOF'
Usage: bash scripts/sitectl.sh <command> [port]

Commands:
  build           Generate the static site
  package         Build and create a release bundle in dist/
  start [port]    Start a local preview server
  stop            Stop the local preview server
  restart [port]  Restart the local preview server
  status          Show preview server status
  all [port]      Build, package, and restart the preview server
  help            Show this message
EOF
}

require_cmd() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "Missing required command: $1" >&2
    exit 1
  fi
}

ensure_dirs() {
  mkdir -p "$RUNTIME_DIR" "$DIST_DIR"
}

read_pid() {
  if [[ -f "$PID_FILE" ]]; then
    tr -d '[:space:]' <"$PID_FILE"
  fi
}

read_port() {
  if [[ -f "$PORT_FILE" ]]; then
    tr -d '[:space:]' <"$PORT_FILE"
  fi
}

is_running() {
  local pid
  pid="$(read_pid)"

  if [[ -z "${pid:-}" ]]; then
    return 1
  fi

  if kill -0 "$pid" >/dev/null 2>&1; then
    return 0
  fi

  rm -f "$PID_FILE"
  rm -f "$PORT_FILE"
  return 1
}

build_site() {
  require_cmd node
  echo "Building site..."
  (
    cd "$ROOT_DIR"
    node scripts/generate-site.js
  )
}

package_site() {
  ensure_dirs
  build_site

  local stamp archive_name bundle_dir
  stamp="$(date '+%Y%m%d-%H%M%S')"
  archive_name="flashpic-top-${stamp}"
  bundle_dir="$DIST_DIR/$archive_name"

  rm -rf "$bundle_dir"
  mkdir -p "$bundle_dir"

  echo "Preparing release bundle..."
  (
    cd "$ROOT_DIR"
    COPYFILE_DISABLE=1 tar \
      --exclude='./.git' \
      --exclude='./.gitignore' \
      --exclude='./.runtime' \
      --exclude='./dist' \
      --exclude='./docs' \
      --exclude='./graphify-out' \
      --exclude='./node_modules' \
      --exclude='./scripts' \
      --exclude='./package.json' \
      --exclude='./AGENTS.md' \
      --exclude='./.DS_Store' \
      -cf - .
  ) | (
    cd "$bundle_dir"
    tar -xf -
  )

  (
    cd "$DIST_DIR"
    COPYFILE_DISABLE=1 tar -czf "${archive_name}.tar.gz" "$archive_name"
    if command -v zip >/dev/null 2>&1; then
      zip -qr "${archive_name}.zip" "$archive_name"
    fi
  )

  echo "Release bundle ready:"
  echo "  $bundle_dir"
  echo "  $DIST_DIR/${archive_name}.tar.gz"
  if [[ -f "$DIST_DIR/${archive_name}.zip" ]]; then
    echo "  $DIST_DIR/${archive_name}.zip"
  fi
}

start_server() {
  ensure_dirs
  require_cmd python3

  local port="${1:-$DEFAULT_PORT}"

  if is_running; then
    echo "Preview server is already running with PID $(read_pid)."
    if [[ -n "$(read_port)" ]]; then
      echo "URL: http://127.0.0.1:$(read_port)/"
    fi
    echo "Log: $LOG_FILE"
    return 0
  fi

  echo "Starting preview server on port $port..."
  local pid
  pid="$(
    ROOT_DIR="$ROOT_DIR" LOG_FILE="$LOG_FILE" PORT="$port" python3 - <<'PY'
import os
import subprocess

root = os.environ["ROOT_DIR"]
log_file = os.environ["LOG_FILE"]
port = os.environ["PORT"]

with open(os.devnull, "rb") as devnull, open(log_file, "ab", buffering=0) as output:
    process = subprocess.Popen(
        ["python3", "-m", "http.server", port, "--directory", root],
        cwd=root,
        stdin=devnull,
        stdout=output,
        stderr=subprocess.STDOUT,
        start_new_session=True,
    )
    print(process.pid)
PY
  )"
  echo "$pid" >"$PID_FILE"
  echo "$port" >"$PORT_FILE"

  sleep 1

  if ! is_running; then
    echo "Preview server failed to start. Check $LOG_FILE" >&2
    exit 1
  fi

  echo "Preview server started."
  echo "URL: http://127.0.0.1:$port/"
  echo "PID: $(read_pid)"
  echo "Log: $LOG_FILE"
}

stop_server() {
  if ! is_running; then
    echo "Preview server is not running."
    return 0
  fi

  local pid
  pid="$(read_pid)"
  echo "Stopping preview server PID $pid..."
  kill "$pid" >/dev/null 2>&1 || true

  for _ in $(seq 1 20); do
    if ! kill -0 "$pid" >/dev/null 2>&1; then
      rm -f "$PID_FILE"
      rm -f "$PORT_FILE"
      echo "Preview server stopped."
      return 0
    fi
    sleep 0.25
  done

  kill -9 "$pid" >/dev/null 2>&1 || true
  rm -f "$PID_FILE"
  rm -f "$PORT_FILE"
  echo "Preview server was force-stopped."
}

status_server() {
  if is_running; then
    echo "Preview server is running with PID $(read_pid)."
    if [[ -n "$(read_port)" ]]; then
      echo "URL: http://127.0.0.1:$(read_port)/"
    fi
    echo "Log: $LOG_FILE"
  else
    echo "Preview server is not running."
  fi
}

restart_server() {
  local port="${1:-$DEFAULT_PORT}"
  stop_server
  start_server "$port"
}

run_all() {
  local port="${1:-$DEFAULT_PORT}"
  package_site
  restart_server "$port"
}

main() {
  local command="${1:-help}"

  case "$command" in
    build)
      build_site
      ;;
    package)
      package_site
      ;;
    start)
      start_server "${2:-$DEFAULT_PORT}"
      ;;
    stop)
      stop_server
      ;;
    restart)
      restart_server "${2:-$DEFAULT_PORT}"
      ;;
    status)
      status_server
      ;;
    all)
      run_all "${2:-$DEFAULT_PORT}"
      ;;
    help|-h|--help)
      usage
      ;;
    *)
      echo "Unknown command: $command" >&2
      usage
      exit 1
      ;;
  esac
}

main "$@"
