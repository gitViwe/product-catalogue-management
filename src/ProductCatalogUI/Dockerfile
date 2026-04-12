# Stage 1: Build Angular
FROM node:20-alpine AS build
WORKDIR /app

# 1. Copy package files directly from the subfolder
COPY ProductCatalogUI/package*.json ./

# 2. Install dependencies (npm install is standard in Alpine)
RUN npm install

# 3. Copy everything FROM the UI subfolder INTO the current /app workdir
COPY ProductCatalogUI/ .

# 4. Use the local node_modules bin path to run the build
# This is the most reliable way to execute 'ng' in Alpine
RUN ./node_modules/.bin/ng build --configuration production

# Stage 2: Serve with Nginx
FROM nginx:alpine
# Note: Ensure 'product-catalog-ui' matches the 'name' in your package.json
COPY --from=build /app/dist/ProductCatalogUI/browser /usr/share/nginx/html
COPY ProductCatalogUI/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
