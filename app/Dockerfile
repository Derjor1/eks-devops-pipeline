# Use an official Node.js runtime as the base image
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package files first so Docker can cache dependency installation
COPY package*.json ./

# Install production dependencies
RUN npm install --only=production

# Copy the rest of the application code into the container
COPY . .

# Tell Docker that the container listens on port 3000
EXPOSE 3000

# Start the application
CMD ["npm", "start"]