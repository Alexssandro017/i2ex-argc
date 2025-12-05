# build
FROM node:18-alpine AS builder
WORKDIR /app

ARG VITE_API_HOST
ARG VITE_API_PORT
ARG VITE_API_BASE

ENV VITE_API_HOST=${VITE_API_HOST}
ENV VITE_API_PORT=${VITE_API_PORT}
ENV VITE_API_BASE=${VITE_API_BASE}

COPY package.json package-lock.json ./
RUN npm install
COPY . .
RUN npm run build

# serve
FROM nginx:stable-alpine
RUN rm -rf /usr/share/nginx/html/*
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
