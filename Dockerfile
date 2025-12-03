# stage: 1
FROM node:20

WORKDIR /app
ADD . /app
RUN yarn install --production
CMD ["node", ".//bin/server.js"]