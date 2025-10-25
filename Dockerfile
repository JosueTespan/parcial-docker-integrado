FROM node:18-alpine

WORKDIR /app

# Copiar manifiestos
COPY package.json package-lock.json* ./

# NOTA PRÁCTICA (fuera del PDF): si no tienes package-lock.json, usa npm install; si lo tienes, usa npm ci.
# Esto evita el error EUSAGE cuando falta el lockfile.
RUN if [ -f package-lock.json ]; then \
      npm ci --omit=dev; \
    else \
      npm install --omit=dev; \
    fi

# Copiar el código de la app
COPY server.js .

# Usar usuario no-root
RUN chown -R node:node /app
USER node

EXPOSE 3000
CMD ["npm","start"]
