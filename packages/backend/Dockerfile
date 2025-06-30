FROM node:18-alpine

WORKDIR /app

# Copy package.json files
COPY package.json ./
COPY packages/shared/package.json ./packages/shared/
COPY packages/backend/package.json ./packages/backend/

# Copy the rest of the application
COPY packages/shared ./packages/shared/
COPY packages/backend ./packages/backend/

# Install dependencies
RUN npm install --workspace=packages/shared --workspace=packages/backend --production

# Build the shared package
RUN npm run build --workspace=packages/shared

# Set environment variables
ENV NODE_ENV=production
ENV PORT=12001
ENV MONGODB_URI=mongodb://mongodb:27017/mall

# Expose the port
EXPOSE 12001

# Start the application
CMD ["node", "packages/backend/dist/index.js"]