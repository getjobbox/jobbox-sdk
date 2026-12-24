# JobBox SDK docs (MkDocs). Run `make` to list the commands.
.DEFAULT_GOAL := help

.PHONY: help
help: ## Show this help
	@awk 'BEGIN {FS = ":.*## "} /^##@/ {printf "\n\033[1m%s\033[0m\n", substr($$0, 5)} /^[a-zA-Z0-9_-]+:.*## / {printf "  \033[36m%-28s\033[0m %s\n", $$1, $$2}' $(firstword $(MAKEFILE_LIST))
.PHONY: docs-install
docs-install: ## Install MkDocs dependencies
	python3 -m pip install -r requirements-docs.txt

.PHONY: docs
docs: ## Serve the docs on http://127.0.0.1:8000
	python3 -m mkdocs serve -a 127.0.0.1:8000

.PHONY: docs-build
docs-build: ## Build the static site into site/
	python3 -m mkdocs build --strict
