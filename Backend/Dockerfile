FROM node:22-alpine AS dependency
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

 
FROM node:22-alpine AS production
WORKDIR /app
ENV NODE_ENV=production
COPY --from=dependency --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node . .
USER node
EXPOSE 3000
CMD ["npm","start"]