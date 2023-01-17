FROM registry.hub.docker.com/denoland/deno
WORKDIR /app
COPY . .
EXPOSE 5000
# RUN deno vendor main.ts
CMD ["deno", "task", "start"]
