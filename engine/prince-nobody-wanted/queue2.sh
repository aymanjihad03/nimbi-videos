export NODE_PATH=$(npm root -g); cd /home/claude/prince
half(){ [ $1 = b ] && node render.js video 1 1428 1788 r/1x.mp4; for p in 2 3 4 5; do n=$(python3 -c "import json;print(round(json.load(open('tl$p.json'))['dur']*30))"); m=$((n*47/100)); [ $1 = a ] && m=$((n*54/100)); m=$((n*53/100)); if [ $1 = a ]; then node render.js video $p 0 $m r/$p$1.mp4; else node render.js video $p $m $n r/$p$1.mp4; fi; done; }
half a > qa.log 2>&1 & half b > qb.log 2>&1 & wait
