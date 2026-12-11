#!/usr/bin/env bash
# Synthesizes every sound effect from ffmpeg's tone and noise generators, so no third-party audio is used.
# Usage: make-sfx.sh OUT_DIR NARRATION_WAV [REWIND_FROM_SECONDS]
# The rewind effect plays the narration backwards from REWIND_FROM_SECONDS (default 0).
set -euo pipefail

out="$1"
narration="$2"
rewind_from="${3:-0}"
mkdir -p "$out"
ff=(ffmpeg -v error -y)

"${ff[@]}" -f lavfi -i "anoisesrc=color=brown:amplitude=0.6:duration=20" -f lavfi -i "anoisesrc=color=pink:amplitude=0.12:duration=20" \
  -filter_complex "[0]lowpass=f=420[a];[1]highpass=f=1400,lowpass=f=5200[b];[a][b]amix=inputs=2:normalize=0,afade=t=in:d=0.5,afade=t=out:st=19.5:d=0.5" "$out/ambience.wav"

"${ff[@]}" -f lavfi -i "aevalsrc='0.35*(sgn(sin(2*PI*415*t))+sgn(sin(2*PI*523*t)))*(lt(t,0.17)+gte(t,0.26)*lt(t,0.5))':d=0.55" \
  -af "lowpass=f=2600,afade=t=out:st=0.46:d=0.08" "$out/horn.wav"

"${ff[@]}" -f lavfi -i "aevalsrc='0.9*sin(2*PI*320*t)*exp(-60*t)+0.5*(random(0)-0.5)*exp(-150*t)':d=0.12" -af "highpass=f=180" "$out/click.wav"

"${ff[@]}" -f lavfi -i "anoisesrc=color=white:amplitude=0.7:duration=0.7" \
  -af "bandpass=f=1100:w=900,afade=t=in:d=0.35:curve=exp,afade=t=out:st=0.35:d=0.35" "$out/whoosh.wav"

"${ff[@]}" -f lavfi -i "aevalsrc='0.95*sin(2*PI*52*t)*exp(-7*t)+0.6*(random(0)-0.5)*exp(-9*t)+0.18*(sin(2*PI*830*t)+sin(2*PI*1290*t)+sin(2*PI*1740*t))*exp(-5*t)':d=1.1" \
  -af "lowpass=f=6000,alimiter=limit=0.95" "$out/crash.wav"

"${ff[@]}" -ss "$rewind_from" -t 15.68 -i "$narration" -f lavfi -i "aevalsrc='0.25*sin(2*PI*(300*t+900*t*t))':d=1.6" \
  -filter_complex "[0]areverse,asetrate=24000*4,aresample=48000,atrim=0:1.6,volume=0.8[r];[1]aresample=48000[w];[r][w]amix=inputs=2:normalize=0,afade=t=in:d=0.08,afade=t=out:st=1.45:d=0.15" "$out/rewind.wav"

"${ff[@]}" -f lavfi -i "aevalsrc='0.45*sin(2*PI*2950*t+3*sin(2*PI*30*t))*(lt(t,0.32)+gte(t,0.44)*lt(t,1.0))':d=1.05" \
  -af "afade=t=out:st=0.92:d=0.1" "$out/whistle.wav"

"${ff[@]}" -f lavfi -i "aevalsrc='0.6*sin(2*PI*(700*t+5200*t*t))*exp(-18*t)':d=0.16" "$out/pop.wav"

"${ff[@]}" -f lavfi -i "aevalsrc='0.4*(sin(2*PI*1320*t)+0.6*sin(2*PI*1980*t))*exp(-5*t)':d=0.9" "$out/ding.wav"

"${ff[@]}" -f lavfi -i "aevalsrc='0.7*(random(0)-0.5)*(exp(-120*t)+exp(-120*abs(t-0.06))*gte(t,0.06))':d=0.15" -af "bandpass=f=1600:w=1400,volume=2" "$out/crack.wav"

"${ff[@]}" -f lavfi -i "aevalsrc='0.5*(sin(2*PI*(70*t+28*t*t))+0.5*sin(2*PI*(140*t+56*t*t)))*(1-exp(-6*t))':d=2.6" \
  -af "lowpass=f=900,afade=t=out:st=2.2:d=0.4" "$out/engines.wav"

"${ff[@]}" -f lavfi -i "aevalsrc='0.6*(random(0)-0.5)*exp(-400*t)':d=0.04" -af "highpass=f=1500" "$out/tick.wav"

"${ff[@]}" -f lavfi -i "aevalsrc='0.35*sin(2*PI*(1900*t-260*t*t))*(0.6+0.4*sin(2*PI*23*t))+0.12*(random(0)-0.5)':d=0.9" \
  -af "bandpass=f=2000:w=1500,afade=t=in:d=0.04,afade=t=out:st=0.7:d=0.2" "$out/screech.wav"
