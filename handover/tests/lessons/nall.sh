# $1 = lessons-per-worker lists are fixed; each lesson prints on its own
w(){ for n in $1; do node /home/user/qa/nt.js $n > /tmp/nt/$n.txt 2>&1; done; }
mkdir -p /tmp/nt
w "11 1 5 9 13 17 21 25 29" & w "12 2 6 10 14 18 22 26 30" & w "3 7 15 19 23 27 4" & w "8 16 20 24 28" &
wait
echo done > /tmp/nt/done.txt
