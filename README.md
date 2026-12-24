# itsmerizzi.github.io

One-page personal portfolio: experience, projects, skills, education and contact links. Plain HTML and CSS, with no JavaScript, build step or third-party resources.

## Preview locally

```sh
docker run --rm -p 127.0.0.1:8088:80 -v "$PWD":/usr/share/nginx/html:ro nginx:alpine
```

Open http://localhost:8088. Stop with Ctrl+C.

## Publishing

GitHub Pages serves this repository (`itsmerizzi/itsmerizzi.github.io`) from the root of `main` at https://itsmerizzi.github.io. Pushing to `main` publishes.

Every committed file is public, so never commit private data here.
