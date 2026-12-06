FROM node:20-alpine

WORKDIR /app

COPY package.json ./
RUN npm install --omit=dev

COPY server.js index.html styles.css data.js app.js robots.txt ./

EXPOSE 3000

CMD ["node", "server.js"]
