# --- Stage 1: Build the Application ---
FROM node:20-alpine AS build
WORKDIR /app

# Copy package files first to leverage Docker caching
COPY package*.json ./
COPY tsconfig.json ./

# Install dependencies, compile TypeScript
RUN npm install
COPY src ./src
RUN npm run build

# --- Stage 2: Create the Final Production Image ---
FROM node:20-alpine AS production
WORKDIR /app

# Copy production dependencies only
COPY package.json ./
RUN npm install --omit=dev

# Copy compiled code from the build stage
COPY --from=build /app/dist ./dist

# Application runs on port 8080 (the default for many Node apps)
EXPOSE 8080

# The command to run the application
CMD ["npm", "start"]