FROM node:20-alpine
WORKDIR /app

# Copy dependency files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install

# Copy the rest of your project code
COPY . .

# Run your custom bot script
CMD ["npm", "run", "bot"]