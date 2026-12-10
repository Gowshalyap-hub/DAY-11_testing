FROM node:24

#set the working directory
WORKDIR /app

#copy the package.json  files
COPY package*.json ./

#install the dependencies
RUN npm install

#copy the rest of the application code
COPY . .

#expose the port
EXPOSE 5000

#start the application
CMD ["node", "server.js"]

