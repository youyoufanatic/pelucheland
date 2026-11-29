# Front PelucheLand : compile le site Angular (version production = vrai backend) puis le sert avec nginx
FROM node:22 AS build
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY angular.json tsconfig.json tsconfig.app.json ./
COPY src ./src
COPY public ./public
RUN npx ng build

FROM nginx:1.27-alpine
COPY docker/front/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /src/dist/peluche-shop/browser /usr/share/nginx/html
