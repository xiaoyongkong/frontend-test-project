BUN ?= bun
IMAGE ?= tidal-conservatory

.PHONY: install dev build lint test test-watch preview docker-build docker-run clean

install:
	$(BUN) install

dev:
	$(BUN) run dev

build:
	$(BUN) run build

lint:
	$(BUN) run lint

test:
	$(BUN) run test

test-watch:
	$(BUN) run test:watch

preview: build
	$(BUN) run preview

docker-build:
	docker build -t $(IMAGE) .

docker-run:
	docker run --rm -p 4173:4173 $(IMAGE)

clean:
	rm -rf node_modules .turbo dist
