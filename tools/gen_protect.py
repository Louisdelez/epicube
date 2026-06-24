#!/usr/bin/env python3
# Datapack "epicube_protect" : protection serveur facon WorldGuard (sans mod de protection).
# Regions de paix (boites) : spawn (ville Genesis) + cimetiere. Dans une region :
#   - joueurs survie -> mode AVENTURE (interdit casser/poser = anti-grief 100%), retour survie en sortant
#   - Resistance 5 + Regen + Saturation -> aucun degat (PvP/mobs/feu/chute), faim geree
#   - kill des mobs hostiles dans la region
#   - exemption : joueurs creatif/spectateur et porteurs du tag "build"
# Respawn cimetiere : world spawn = ville (arrivee) ; a la mort (score deathCount) -> tp au cimetiere.
import os, json

# ----- regions (x1,z1,x2,z2,y1,y2) -----
SPAWN = (-792,-1134,-680,-1022, 50,130)   # ville Genesis (-736,-1078) +-56
CEM   = (-972,-1110,-908,-1046, 50,120)   # cimetiere (-940,-1078) +-32
def box(r):  # -> selecteur @a[...] coords
    x1,z1,x2,z2,y1,y2=r
    return f"x={x1},dx={x2-x1},y={y1},dy={y2-y1},z={z1},dz={z2-z1}"
# point de respawn cimetiere (devant le memorial, face nord)
CEM_RESPAWN = "-940 73 -1070 0 0"

base="/tmp/protectdp"
os.makedirs(f"{base}/data/epicube/function",exist_ok=True)
os.makedirs(f"{base}/data/minecraft/tags/function",exist_ok=True)
os.makedirs(f"{base}/data/epicube/tags/entity_type",exist_ok=True)

open(f"{base}/pack.mcmeta","w").write(json.dumps({"pack":{"description":"Epicube — protection des zones de paix","pack_format":101,"min_format":[101,0],"max_format":[101,0]}})+"\n")
open(f"{base}/data/minecraft/tags/function/load.json","w").write(json.dumps({"values":["epicube:p_load"]})+"\n")
open(f"{base}/data/minecraft/tags/function/tick.json","w").write(json.dumps({"values":["epicube:p_tick"]})+"\n")

# liste des hostiles a purger en zone
HOSTILES=["zombie","husk","drowned","zombie_villager","skeleton","stray","bogged","creeper",
 "spider","cave_spider","witch","slime","phantom","enderman","pillager","vindicator","evoker",
 "ravager","vex","silverfish","endermite","zoglin","hoglin","piglin_brute","warden","breeze",
 "zombified_piglin","blaze","ghast","magma_cube","wither_skeleton","guardian","elder_guardian","shulker"]
open(f"{base}/data/epicube/tags/entity_type/hostiles.json","w").write(
    json.dumps({"replace":False,"values":[f"minecraft:{h}" for h in HOSTILES]})+"\n")

LOAD=[
 "scoreboard objectives add deaths deathCount",
 'tellraw @a {"text":"[Epicube] Zones de paix protegees (spawn + cimetiere).","color":"aqua"}',
]
open(f"{base}/data/epicube/function/p_load.mcfunction","w").write("\n".join(LOAD)+"\n")

TICK=[
 "tag @a remove in_peace",
 f"tag @a[{box(SPAWN)}] add in_peace",
 f"tag @a[{box(CEM)}] add in_peace",
 # anti-grief : survie -> aventure (sauf tag build) ; sortie : aventure -> survie (sauf build)
 "gamemode adventure @a[tag=in_peace,tag=!build,gamemode=survival]",
 "gamemode survival @a[tag=!in_peace,tag=!build,gamemode=adventure]",
 # zone 100% paisible : aucun degat + confort
 "effect give @a[tag=in_peace] minecraft:resistance 4 4 true",
 "effect give @a[tag=in_peace] minecraft:regeneration 4 1 true",
 "effect give @a[tag=in_peace] minecraft:saturation 4 0 true",
 "effect give @a[tag=in_peace] minecraft:fire_resistance 4 0 true",
 # no mobs hostiles dans les regions
 f"kill @e[type=#epicube:hostiles,{box(SPAWN)}]",
 f"kill @e[type=#epicube:hostiles,{box(CEM)}]",
 # respawn cimetiere : detecter la mort -> tp
 "execute as @a[scores={deaths=1..}] at @s run function epicube:on_respawn",
]
open(f"{base}/data/epicube/function/p_tick.mcfunction","w").write("\n".join(TICK)+"\n")

RESP=[
 "scoreboard players set @s deaths 0",
 f"tp @s {CEM_RESPAWN}",
 'title @s actionbar {"text":"Le Champ du Repos — tu reviens parmi les pionniers.","color":"gray","italic":true}',
 "playsound minecraft:block.bell.resonate ambient @s ~ ~ ~ 0.6 0.7",
]
open(f"{base}/data/epicube/function/on_respawn.mcfunction","w").write("\n".join(RESP)+"\n")
print("datapack protection -> /tmp/protectdp")
print("SPAWN box:",box(SPAWN))
print("CEM box  :",box(CEM))
