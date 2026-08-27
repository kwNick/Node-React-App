FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

# ARG VITE_NODE_API_URL
# ENV VITE_NODE_API_URL=$VITE_NODE_API_URL

RUN npm run build

# For 
EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
# CMD ["npm", "run", "dev", "--"]

# Serve React app with Nginx
# FROM nginx:alpine

# COPY --from=builder /app/dist /usr/share/nginx/html

# EXPOSE 80

# CMD ["nginx", "-g", "daemon off;"]