
.PHONY: web-dev web-build web-check
web-dev:
	cd apps/web && npm run dev
web-build:
	cd apps/web && node build.mjs
web-check:
	cd apps/web && node --check public/site.js && node build.mjs
