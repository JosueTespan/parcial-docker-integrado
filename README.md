#Comandos y Resultados (Ejercicio 1, 2 y 3)

## Ejercicio 1 — API + Dockerfile

### Comandos
docker build -t parcial-api .
docker run -d --name parcial-api -p 3000:3000 parcial-api
curl http://localhost:3000/health
curl http://localhost:3000/
docker images parcial-api

### Resultados
# curl /health
{"status":"OK"}

# curl /
{"estudiante":{"nombre":"JOSUE ISRAEL TESPAN RODRIGUEZ","expediente":"25761","codigo":"TR22-I04-001"},"curso":"Implantación de Sistemas","parcial":"Segundo Parcial - Ejercicio 1"}

# docker images parcial-api (ejemplo)
REPOSITORY      TAG       IMAGE ID       CREATED          SIZE
parcial-api     latest    a1b2c3d4e5f6   X minutes ago    180MB


## Ejercicio 2 — PostgreSQL + Volumen

### Comandos
docker volume create db_data
docker volume ls
docker run -d --name parcial-db \
  -e POSTGRES_USER=admin \
  -e POSTGRES_PASSWORD=12345 \
  -e POSTGRES_DB=parcial_db \
  -v db_data:/var/lib/postgresql/data \
  -p 5432:5432 \
  postgres:16-alpine

docker exec -it parcial-db psql -U admin -d parcial_db \
  -c "CREATE TABLE IF NOT EXISTS estudiantes (id SERIAL PRIMARY KEY, nombre TEXT NOT NULL, expediente TEXT NOT NULL, creado_en TIMESTAMP DEFAULT NOW());"

docker exec -it parcial-db psql -U admin -d parcial_db \
  -c "INSERT INTO estudiantes (nombre, expediente) VALUES ('JOSUE ISRAEL TESPAN RODRIGUEZ','25761');"

docker exec -it parcial-db psql -U admin -d parcial_db -c "SELECT * FROM estudiantes;"

docker restart parcial-db
docker exec -it parcial-db psql -U admin -d parcial_db -c "SELECT * FROM estudiantes;"

### Resultados
# docker volume ls (ejemplo)
DRIVER    VOLUME NAME
local     db_data

# SELECT * FROM estudiantes; (ejemplo)
 id |            nombre             | expediente |         creado_en
----+-------------------------------+------------+----------------------------
  1 | JOSUE ISRAEL TESPAN RODRIGUEZ | 25761      | 2025-10-24 19:45:00.000000


## Ejercicio 3 — Docker Compose (API + DB)

### Comandos
docker compose down -v 2>/dev/null || true
docker rm -f parcial-api 2>/dev/null || true
docker rm -f parcial-db 2>/dev/null || true
docker compose up -d --build
docker compose ps
docker inspect -f '{{.State.Health.Status}}' parcial-db
curl http://localhost:3000/health
curl http://localhost:3000/
curl http://localhost:3000/db-check

### Resultados
# docker compose ps (ejemplo)
NAME                                   IMAGE                                STATE   PORTS
parcial-docker-integrado-db-1          postgres:16-alpine                   Up      0.0.0.0:5432->5432/tcp
parcial-docker-integrado-api-1         parcial-docker-integrado-api:latest  Up      0.0.0.0:3000->3000/tcp

# inspect health (ejemplo)
healthy

# curl /health
{"status":"OK"}

# curl /
{"estudiante":{"nombre":"JOSUE ISRAEL TESPAN RODRIGUEZ","expediente":"25761","codigo":"TR22-I04-001"},"curso":"Implantación de Sistemas","parcial":"Segundo Parcial - Ejercicio 3"}

# curl /db-check
{"status":"DB_OK","detalles":{"ahora":"2025-10-24T20:00:00.000Z","total_estudiantes":"1"}}
