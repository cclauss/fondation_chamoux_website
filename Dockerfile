FROM alpine:3.22 AS build

ARG TARGETARCH
RUN case "$TARGETARCH" in \
      amd64) checksum=fafdf1a78bb49fcf477407e11cb5a4e746cb819aeb870e80253b9e3a6be3537f ;; \
      arm64) checksum=332a02cf1fb8c15717befab8d80b03d47041820c208f614c6c40e3c424067f6f ;; \
      *) echo "Unsupported architecture: $TARGETARCH" >&2; exit 1 ;; \
    esac \
    && wget -q -O /tmp/hugo.tar.gz "https://github.com/gohugoio/hugo/releases/download/v0.171.1/hugo_extended_0.171.1_linux-${TARGETARCH}.tar.gz" \
    && echo "$checksum  /tmp/hugo.tar.gz" | sha256sum -c - \
    && tar -xzf /tmp/hugo.tar.gz -C /usr/local/bin hugo \
    && rm /tmp/hugo.tar.gz

WORKDIR /src
COPY hugo.toml ./
COPY content/ content/
COPY assets/ assets/
COPY layouts/ layouts/
COPY i18n/ i18n/
COPY static/ static/
COPY themes/ananke/ themes/ananke/
RUN hugo --gc --minify

FROM nginxinc/nginx-unprivileged:1.28-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /src/public/ /usr/share/nginx/html/
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
    CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1
