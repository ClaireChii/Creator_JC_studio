# Third-party components

Creator JC Studio includes Electron (MIT), Chromium and Node.js, with their licenses in the application framework resources.

FFmpeg and FFprobe are distributed through @ffmpeg-installer/darwin-arm64 and @ffprobe-installer/darwin-arm64. These tools include GPL/LGPL components, including libx264, and are separate executable processes rather than linked application libraries. FFmpeg project: https://ffmpeg.org/ ; source and licensing: https://ffmpeg.org/download.html and https://ffmpeg.org/legal.html . Installer build provenance is recorded in the installed package README/package.json and executable build configuration. See bundled media-licenses for included package metadata and license notices.

This build is intended for local evaluation. Redistribution requires reviewing the exact FFmpeg build configuration and fulfilling the applicable source and notice obligations.
