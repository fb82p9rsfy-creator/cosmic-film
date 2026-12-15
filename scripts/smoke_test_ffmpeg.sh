#!/usr/bin/env bash
set -euo pipefail

command -v ffmpeg >/dev/null || { echo "ffmpeg is required" >&2; exit 1; }
command -v ffprobe >/dev/null || { echo "ffprobe is required" >&2; exit 1; }

tmp_dir="$(mktemp -d)"
trap 'rm -rf "$tmp_dir"' EXIT

ffmpeg -hide_banner -loglevel error -y \
  -f lavfi -i "color=c=0x0A1628:s=1920x1080:r=30:d=1" \
  -c:v libx264 -pix_fmt yuv420p -t 1 "$tmp_dir/irad-smoke-test.mp4"

stream_info="$(ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,r_frame_rate -of csv=p=0 \
  "$tmp_dir/irad-smoke-test.mp4")"

if [[ "$stream_info" != "1920,1080,30/1" ]]; then
  echo "Unexpected smoke-test video format: $stream_info" >&2
  exit 1
fi

echo "FFmpeg smoke test passed (1920x1080, 30 fps)."
