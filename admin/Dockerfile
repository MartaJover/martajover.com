FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

EXPOSE 4322

ENV HOST=0.0.0.0
ENV PUBLIC_API_URL=http://localhost:8000

CMD ["npm", "run", "dev"]
