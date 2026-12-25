FROM node:20-alpine

WORKDIR /app

# Optional root certificates (filtered network / antivirus).
# Every .crt file in certs/ is added to Node's trusted certificates. An empty folder is fine.
COPY certs/ /tmp/certs/
RUN (cat /etc/ssl/certs/ca-certificates.crt /tmp/certs/*.crt 2>/dev/null || true) > /usr/local/share/extra-ca.crt
ENV NODE_EXTRA_CA_CERTS=/usr/local/share/extra-ca.crt

COPY package.json .
RUN npm install

COPY . .

CMD ["npm", "start"]