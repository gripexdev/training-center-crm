# Mock BigBlueButton server for development
FROM node:20-alpine
WORKDIR /app

COPY package.json ./
RUN npm install --production --quiet

COPY server.js meeting.html ./

ENV MOCK_BBB_PORT=8081
ENV MOCK_BBB_SECRET=8cd4ef46e7a5cc80078c5f9b1d3e2f4a6b5c7d9e0f1a2b3c4d5e6f7a8b9c0d1e

EXPOSE 8081

CMD ["node", "server.js"]
