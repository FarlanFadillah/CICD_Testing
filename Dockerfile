FROM node:22

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

RUN npx knex migrate:latest 

RUN npx knex seed:run

CMD [ "node", "src/index.js" ]