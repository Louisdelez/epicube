#!/bin/bash
# Minecraft Fabric Server Launcher
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"
JVM_OPTS=""
[ -f jvm.options ] && JVM_OPTS="@jvm.options"
exec java $JVM_OPTS -jar fabric-server-launch.jar nogui
