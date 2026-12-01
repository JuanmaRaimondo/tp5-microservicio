# 1. Traemos un sistema operativo Linux ultra ligero que ya tiene Node.js instalado
FROM node:18-alpine

# 2. Le decimos a Docker en qué carpeta interna va a trabajar
WORKDIR /app

# 3. Copiamos los archivos de dependencias de nuestro proyecto al contenedor
COPY package*.json ./

# 4. Le ordenamos a Docker que instale las librerías (ej. Express)
RUN npm install

# 5. Copiamos el resto de nuestro código (app.js, etc.) dentro del contenedor
COPY . .

# 6. Exponemos el puerto por el que se comunica nuestro microservicio
EXPOSE 3000

# 7. El comando final que se ejecutará cuando el contenedor se encienda
CMD ["node", "app.js"]