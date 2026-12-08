FROM node:22-bookworm-slim

WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl \
  && rm -rf /var/lib/apt/lists/*

RUN corepack enable && corepack prepare pnpm@11.1.3 --activate

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm exec prisma generate && pnpm build

ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
ENV DATABASE_URL=file:/data/prod.db

EXPOSE 3000

CMD ["sh", "-c", "test -n \"$JWT_SECRET\" || { echo 'JWT_SECRET is required' >&2; exit 1; }; mkdir -p /data; ln -sfn /data/paillier-keys.json /app/paillier-keys.json; pnpm exec prisma migrate deploy && pnpm start"]