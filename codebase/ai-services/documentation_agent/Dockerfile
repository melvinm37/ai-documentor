FROM node:20-alpine

WORKDIR /app

COPY package.json ./
RUN npm install

COPY . .

ENV PLANE=documentation
ENV LOG_LEVEL=info

CMD ["node", "index.js"]
