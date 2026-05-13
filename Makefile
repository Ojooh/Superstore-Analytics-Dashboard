.PHONY: dev build-static prod test build docker-up docker-dev

dev:
	./scripts/superstore.sh dev

build-static:
	./scripts/superstore.sh build-static

prod:
	./scripts/superstore.sh prod

test:
	./scripts/superstore.sh test

build:
	docker compose build

docker-up:
	docker compose up --build

docker-dev:
	docker compose -f docker-compose.dev.yml up --build
