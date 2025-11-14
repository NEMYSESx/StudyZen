# Docker Setup for Apache Tika Server

This project uses Docker to run the Apache Tika server, making it easier to manage and more reliable.

## Prerequisites

- **Docker Desktop** installed and running
  - Download from: https://www.docker.com/products/docker-desktop
  - Make sure Docker Desktop is running before starting the application

## Quick Start

### Start Everything (Tika + Next.js)
```bash
start-all.bat
```

This script will:
1. Check if Docker is installed and running
2. Build the Tika Docker image (if needed)
3. Start the Tika server container
4. Wait for Tika to be ready
5. Start the Next.js development server

### Start Only Tika Server
```bash
docker-compose up -d tika
```

### Stop Tika Server
```bash
stop-tika.bat
```

Or manually:
```bash
docker-compose down tika
```

## Docker Files

- **`Dockerfile.tika`** - Custom Docker image definition for Apache Tika server
- **`docker-compose.yml`** - Docker Compose configuration for Tika service (uses custom Dockerfile)
- **`docker-compose.official.yml`** - Alternative using official Apache Tika Docker image (simpler option)
- **`.dockerignore`** - Files to exclude from Docker build context

### Using Official Apache Tika Image (Recommended)

For simplicity, you can use the official Apache Tika Docker image instead of building a custom one:

1. Replace `docker-compose.yml` with `docker-compose.official.yml`:
   ```bash
   copy docker-compose.official.yml docker-compose.yml
   ```

2. The official image is maintained by Apache and automatically updated.

### Using Custom Dockerfile

The custom `Dockerfile.tika` builds a Tika server image from scratch. This gives you more control but requires building the image.

## Configuration

### Tika Server URL

The Tika server URL can be configured via environment variable:

```env
TIKA_SERVER_URL=http://localhost:9998
```

Default: `http://localhost:9998`

### Port Configuration

The Tika server runs on port **9998** by default. This is configured in:
- `docker-compose.yml` (port mapping)
- `Dockerfile.tika` (container port)

To change the port, update both files and the `TIKA_SERVER_URL` environment variable.

## Troubleshooting

### Check Tika Container Status
```bash
docker ps -a | findstr tika
```

### View Tika Container Logs
```bash
docker logs tika-server
```

### Restart Tika Container
```bash
docker-compose restart tika
```

### Rebuild Tika Image
```bash
docker-compose build --no-cache tika
docker-compose up -d tika
```

### Check if Port is in Use
```bash
netstat -ano | findstr :9998
```

## How It Works

1. **Docker Image**: The `Dockerfile.tika` creates a Docker image with:
   - Java 17 runtime (Eclipse Temurin)
   - Apache Tika server JAR
   - Health check configuration

2. **Docker Compose**: The `docker-compose.yml` file:
   - Builds the Tika image
   - Maps port 9998 from container to host
   - Configures health checks
   - Sets up networking

3. **Application Integration**: The Next.js app connects to `http://localhost:9998`, which is mapped to the Docker container.

## Benefits of Docker

- ✅ **Isolated Environment**: Tika runs in its own container
- ✅ **Easy Management**: Start/stop with simple commands
- ✅ **Consistent Setup**: Same environment across all machines
- ✅ **No Java Installation Required**: Java is included in the Docker image
- ✅ **Automatic Health Checks**: Docker monitors Tika server health
- ✅ **Easy Updates**: Update Tika by rebuilding the Docker image

## Manual Tika Server (Alternative)

If you prefer to run Tika without Docker, you can:

1. Install Java 17 or later
2. Download `tika-app-3.2.3.jar`
3. Run: `java -jar tika-app-3.2.3.jar --server --host 0.0.0.0 --port 9998`

However, using Docker is recommended for better reliability and easier management.

