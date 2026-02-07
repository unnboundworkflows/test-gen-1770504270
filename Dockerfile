FROM node:24-alpine

RUN apk add --no-cache tini

ENTRYPOINT ["/sbin/tini", "--"]

EXPOSE 3051
ENV PORT=3051

WORKDIR /app

COPY package*.json ./

RUN npm ci --no-audit --no-fund

COPY . .

RUN npm run build && npm ci --omit=dev --no-audit --no-fund

ENV NODE_ENV=production

CMD ["npm", "run", "start"]