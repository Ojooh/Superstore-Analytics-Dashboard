#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BACKEND_DIR="$ROOT_DIR/backend"
FRONTEND_DIR="$ROOT_DIR/frontend"
STATIC_DIR="$BACKEND_DIR/app/static"

run_dev() {
  echo "Starting backend on http://localhost:8000"
  (
    cd "$BACKEND_DIR"
    python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
  ) &
  BACKEND_PID=$!

  echo "Starting frontend on http://localhost:5173"
  (
    cd "$FRONTEND_DIR"
    npm run dev -- --port 5173
  ) &
  FRONTEND_PID=$!

  cleanup() {
    kill "$BACKEND_PID" "$FRONTEND_PID" 2>/dev/null || true
  }

  trap cleanup EXIT INT TERM
  wait "$BACKEND_PID" "$FRONTEND_PID"
}

build_static() {
  echo "Building frontend"
  (
    cd "$FRONTEND_DIR"
    if [ ! -d node_modules ]; then
      npm install
    fi
    npm run build
  )

  echo "Copying frontend build to backend static directory"
  rm -rf "$STATIC_DIR"
  mkdir -p "$STATIC_DIR"
  cp -R "$FRONTEND_DIR/dist/." "$STATIC_DIR/"
}

run_prod() {
  build_static
  echo "Starting production server on http://localhost:8000"
  (
    cd "$BACKEND_DIR"
    python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
  )
}

run_tests() {
  (
    cd "$ROOT_DIR"
    python -m pytest backend/tests
  )
  (
    cd "$FRONTEND_DIR"
    npm test
    npm run build
  )
}

case "${1:-}" in
  dev)
    run_dev
    ;;
  build-static)
    build_static
    ;;
  prod)
    run_prod
    ;;
  test)
    run_tests
    ;;
  *)
    echo "Usage: ./scripts/superstore.sh {dev|build-static|prod|test}"
    exit 1
    ;;
esac
