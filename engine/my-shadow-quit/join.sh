p=$1; printf "file 'r/${p}0.mp4'\nfile 'r/${p}1.mp4'\nfile 'r/${p}2.mp4'\n" > c$p.txt
ffmpeg -v error -y -f concat -safe 0 -i c$p.txt -i v/mix$p.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart my-shadow-quit-part-$p.mp4
ffprobe -v error -show_entries format=duration,size -of csv=p=0 my-shadow-quit-part-$p.mp4
ffmpeg -v error -y -i my-shadow-quit-part-$p.mp4 -vf "fps=2/3,scale=170:-1,tile=11x4" -frames:v 1 f$p.jpg
