FROM node:20-alpine

WORKDIR /app

COPY certs/avast-root.crt certs/netfree-root-x2-rsa.crt /tmp/certs/
RUN cat /tmp/certs/*.crt > /usr/local/share/extra-ca.crt
ENV NODE_EXTRA_CA_CERTS=/usr/local/share/extra-ca.crt

COPY package.json .
RUN npm install

COPY . .

CMD ["npm", "start"]