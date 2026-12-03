# macOS 安装与启动

安装包：Creator-JC-Studio-0.2.4-macOS-arm64.dmg，约137MB。

支持 Apple Silicon（M系列），macOS 13 或更新版本。当前没有 Intel 构建。

1. 双击 DMG。
2. 将 Creator JC Studio 拖到 Applications（应用程序）。
3. 从应用程序启动，无需终端、Node.js 或单独安装 FFmpeg。
4. 第一次录制时允许摄像头和麦克风权限。若被拒绝，到系统设置的隐私与安全性中修改，再重开应用。

此版本是本地 ad-hoc 签名的测试版，没有 Apple Developer ID 签名或公证。若 macOS 阻止打开，在确认安装包来源为本项目后，可在“系统设置 → 隐私与安全性”中选择“仍要打开”。无需关闭系统安全保护。

默认录像目录是系统 Movies（影片）目录下的 Creator JC Studio，可在工作台里更改。项目JSON仍需另行保存，项目数据与录像不会上传。安装包不包含浏览器工作台里的现有项目、个人课件或录像；需要从浏览器导出项目JSON，再在App里打开。更新/替换App不应删除录像目录。

已在DMG挂载的App上使用虚拟设备验证启动、采集、自动关闭设备、内置FFmpeg转MP4及竖屏课件合成；并把PATH限制为系统目录，避免使用Homebrew工具。FFmpeg/FFprobe依赖检查仅含macOS系统库。真实设备和1/5/30分钟录制尚未验收。

开发者重建：npm ci，然后 npm run package:mac。输出位于release/，打包配置electron-builder.json。安装包采用当前本地源码，不自动发布到GitHub。
