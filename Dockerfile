# For later: serve the site from your own cluster.
#   docker build -t my-galaxy .
#   docker run -p 8080:80 my-galaxy    → http://localhost:8080
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
