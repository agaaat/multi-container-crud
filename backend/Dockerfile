# Gunakan base image Node.js yang ringan
FROM node:20-alpine

# Tentukan direktori kerja di dalam container
WORKDIR /app

# Copy file package.json & package-lock.json dulu
# (biar caching npm install tetap efisien)
COPY package*.json ./

# Install dependencies sesuai package.json
RUN npm install

# Copy semua kode backend ke container
COPY . .

# Ekspos port backend (5000)
EXPOSE 5000

# Jalankan server dengan nodemon agar auto-restart saat dev
CMD ["npm", "run", "dev"]
