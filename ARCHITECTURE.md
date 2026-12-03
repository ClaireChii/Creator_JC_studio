# 架构

Phase 1 使用 Vite 和原生 JavaScript DOM，工作台没有云端依赖。Electron 用作桌面容器，contextIsolation / sandbox 开启，Node 集成关闭，无自定义 IPC，禁止打开外部窗口。当前阶段避免引入尚无必要的框架状态层。

项目 schema_version=1，保存原始 Markdown、清理后的段落、内嵌课件图片、按页绑定和工作台设置。界面内容以 textContent 渲染，不执行 Markdown HTML。文件导出为独立 JSON，本机 IndexedDB 保存最近项目。

媒体阶段另行实现 Main / preload 最小权限 IPC、流式写盘和整数微秒单调时间轴。原始矩形人像不得与课件或提词器预先合成。FFmpeg 调度使用参数数组，不通过 shell 拼接。现有工作台尚未验证媒体能力。

## Phase 2 录制

Renderer 仅采集一次音视频流，MediaRecorder 每秒生成 WebM 分块，串行写入目录；不累积整段 Blob。音量分析复用同一麦克风流，不输出扬声器。预览为镜像方形，录制保留完整原始矩形画面和参考音频。Recorder 的 start/pause/resume 事件驱动单调时钟，内部整数微秒；暂停期事件带 during_pause，恢复时重建当前课件事件。

Electron preload 仅暴露 open/write/close 三个录制接口。Main 验证发送窗口与主 frame，以 UUID 映射文件句柄，用户只能通过原生目录选择器授权目录，写入使用独占创建，逐块大小限制 32MB。录制打开期间阻止桌面窗口关闭。浏览器用 File System Access API，选择目录后创建唯一子目录并流式写入。无云端上传。

目前使用 WebM VP8/Opus，非 MP4；音轨随原视频保留。未验证硬件编码。录制引用外部目录，项目 JSON 不包含录像。后续媒体工作进程负责探测、解复用及剪映用 MP4 转换。
