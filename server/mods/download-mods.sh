#!/usr/bin/env bash
# Downloads every third-party mod (pinned versions) into ./ — run from server/mods/.
# Custom Epicube mods are NOT here: build them from /mods or grab them from epicube.ch (see MODS.md).
set -euo pipefail
cd "$(dirname "$0")"
echo "Downloading third-party mods (Fabric, MC 26.1.2)..."

curl -fL --retry 3 -o "fabric-api-0.152.1+26.1.2.jar" "https://cdn.modrinth.com/data/P7dR8mSH/versions/NqRnXk9x/fabric-api-0.152.1%2B26.1.2.jar" && echo "  ✓ fabric-api-0.152.1+26.1.2.jar"
curl -fL --retry 3 -o "polymer-bundled-0.16.5+26.1.2.jar" "https://cdn.modrinth.com/data/xGdtZczs/versions/tqJUyql2/polymer-bundled-0.16.5%2B26.1.2.jar" && echo "  ✓ polymer-bundled-0.16.5+26.1.2.jar"
curl -fL --retry 3 -o "LuckPerms-Fabric-5.5.54.jar" "https://cdn.modrinth.com/data/Vebnzrzj/versions/Nq5UZXxA/LuckPerms-Fabric-5.5.54.jar" && echo "  ✓ LuckPerms-Fabric-5.5.54.jar"
curl -fL --retry 3 -o "voicechat-fabric-2.6.18+26.1.2.jar" "https://cdn.modrinth.com/data/9eGKb6K1/versions/DpT86E4Q/voicechat-fabric-2.6.18%2B26.1.2.jar" && echo "  ✓ voicechat-fabric-2.6.18+26.1.2.jar"
curl -fL --retry 3 -o "lithium-fabric-0.24.5+mc26.1.2.jar" "https://cdn.modrinth.com/data/gvQqBUqZ/versions/GiCfpS6V/lithium-fabric-0.24.5%2Bmc26.1.2.jar" && echo "  ✓ lithium-fabric-0.24.5+mc26.1.2.jar"
curl -fL --retry 3 -o "c2me-fabric-mc26.1.2-0.4.0-alpha.0.9.jar" "https://cdn.modrinth.com/data/VSNURh3q/versions/OP2HbGbP/c2me-fabric-mc26.1.2-0.4.0-alpha.0.9.jar" && echo "  ✓ c2me-fabric-mc26.1.2-0.4.0-alpha.0.9.jar"
curl -fL --retry 3 -o "vmp-fabric-mc26.1.2-0.2.0+beta.7.234-all.jar" "https://cdn.modrinth.com/data/wnEe9KBa/versions/9f7J0dAp/vmp-fabric-mc26.1.2-0.2.0%2Bbeta.7.234-all.jar" && echo "  ✓ vmp-fabric-mc26.1.2-0.2.0+beta.7.234-all.jar"
curl -fL --retry 3 -o "servercore-fabric-1.5.17+26.1.2.jar" "https://cdn.modrinth.com/data/4WWQxlQP/versions/2siue87F/servercore-fabric-1.5.17%2B26.1.2.jar" && echo "  ✓ servercore-fabric-1.5.17+26.1.2.jar"
curl -fL --retry 3 -o "krypton-0.3.0.jar" "https://cdn.modrinth.com/data/fQEb0iXm/versions/kYAGItyj/krypton-0.3.0.jar" && echo "  ✓ krypton-0.3.0.jar"
curl -fL --retry 3 -o "ferritecore-9.0.0-fabric.jar" "https://cdn.modrinth.com/data/uXXizFIs/versions/d5ddUdiB/ferritecore-9.0.0-fabric.jar" && echo "  ✓ ferritecore-9.0.0-fabric.jar"
curl -fL --retry 3 -o "ScalableLux-0.2.0+fabric.2b63825-all.jar" "https://cdn.modrinth.com/data/Ps1zyz6x/versions/gYbHVCz8/ScalableLux-0.2.0%2Bfabric.2b63825-all.jar" && echo "  ✓ ScalableLux-0.2.0+fabric.2b63825-all.jar"
curl -fL --retry 3 -o "alternate-current-mc26.1-1.9.0.jar" "https://cdn.modrinth.com/data/r0v8vy1s/versions/PGm6TCxh/alternate-current-mc26.1-1.9.0.jar" && echo "  ✓ alternate-current-mc26.1-1.9.0.jar"
curl -fL --retry 3 -o "Chunky-Fabric-1.5.3.jar" "https://cdn.modrinth.com/data/fALzjamp/versions/4Eotm6ov/Chunky-Fabric-1.5.3.jar" && echo "  ✓ Chunky-Fabric-1.5.3.jar"
curl -fL --retry 3 -o "spark-1.10.172-fabric.jar" "https://cdn.modrinth.com/data/l6YH9Als/versions/J1GUYyGQ/spark-1.10.172-fabric.jar" && echo "  ✓ spark-1.10.172-fabric.jar"

echo
echo "Epicube custom mods — choose one:"
echo "  A) build: (cd ../../mods/aegis && ./gradlew build) etc., then copy build/libs/*.jar here"
echo "  B) download:"
for f in aegis-1.0.0.jar cargo-1.0.0.jar revenant-1.0.0.jar echoesauctionhouse-1.0.2.jar; do
  echo "     https://epicube.ch/mods/$f"
done
echo
echo "Done. Place all jars in your server\'s mods/ folder."
