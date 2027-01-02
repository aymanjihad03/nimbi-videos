cd /home/claude/prince; p=$1; printf "file 'r/${p}a.mp4'\nfile 'r/${p}b.mp4'\n" > c$p.txt
M=$(ffmpeg -hide_banner -i v/mix$p.wav -af loudnorm=I=-14:TP=-1.6:LRA=11:print_format=json -f null - 2>&1 | python3 -c "
import sys,json;s=sys.stdin.read();j=json.loads(s[s.rindex('{'):s.rindex('}')+1]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
ffmpeg -v error -y -f concat -safe 0 -i c$p.txt -i v/mix$p.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1.6:LRA=11:$M" -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart prince-part-$p.mp4
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,nb_frames -of csv=p=0 prince-part-$p.mp4
ffmpeg -hide_banner -i prince-part-$p.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
