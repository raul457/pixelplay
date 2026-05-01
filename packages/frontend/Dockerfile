FROM node:20-alpine AS builder
WORKDIR /app

# Copia raiz do monorepo (workspace config)
COPY package.json ./

# Copia o shared e o frontend
COPY packages/shared ./packages/shared
COPY packages/frontend ./packages/frontend

# Instala todas as dependências via workspace (resolve @pixel-arena/shared local)
RUN npm install

# Compila o shared primeiro
WORKDIR /app/packages/shared
RUN npm run build

# Compila o frontend
WORKDIR /app/packages/frontend
RUN npm run build

FROM nginx:alpine AS runner
COPY --from=builder /app/packages/frontend/dist /usr/share/nginx/html
COPY packages/frontend/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
