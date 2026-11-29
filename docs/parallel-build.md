
# Parallel Docker Build

This feature prepares the Task Manager application
for parallel Docker image builds.

## Supported Node.js versions

- Node.js 22
- Node.js 24

## Docker Build Commands

docker build --build-arg NODE_VERSION=22 -t task-manager:node22 .

docker build --build-arg NODE_VERSION=24 -t task-manager:node24 .

Both images can be built in parallel using Jenkins.
