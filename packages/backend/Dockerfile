FROM node:20-alpine AS builder
WORKDIR /app

# Copia raiz do monorepo (workspace config)
COPY package.json ./

# Copia o shared e o backend
COPY packages/shared ./packages/shared
COPY packages/backend ./packages/backend

# Instala todas as dependências via workspace (resolve @pixel-arena/shared local)
RUN npm install

# Compila o shared primeiro
WORKDIR /app/packages/shared
RUN npm run build

# Compila o backend
WORKDIR /app/packages/backend
RUN npx prisma generate
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# Copia node_modules do workspace root (contém o symlink para shared)
COPY --from=builder /app/node_modules ./node_modules

# Copia o shared compilado (necessário pois node_modules/@pixel-arena/shared aponta aqui)
COPY --from=builder /app/packages/shared ./packages/shared

# Copia o backend compilado
COPY --from=builder /app/packages/backend/dist ./packages/backend/dist
COPY --from=builder /app/packages/backend/prisma ./packages/backend/prisma
COPY --from=builder /app/packages/backend/package.json ./packages/backend/

RUN mkdir -p packages/backend/uploads

WORKDIR /app/packages/backend
EXPOSE 3001
CMD ["node", "dist/server.js"]
