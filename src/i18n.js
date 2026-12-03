let language='en';const dictionary=new Map(`新建|New project
打开项目|Open project
保存项目（JSON）|Save project (JSON)
导入讲稿|Import script
导入课件（PNG / JPG）|Import slides (PNG / JPG)
提词|Prompter
自动滚动|Auto scroll
手动滚动|Manual scroll
字号|Font size
速度|Speed
讲稿宽度|Script width
逐字稿|Script
编辑 / 粘贴讲稿|Edit / paste script
导出讲稿|Export script
真人位置|Camera position
真人大小|Camera size
真人小方块|Camera preview
左上|Top left
左下|Bottom left
右上|Top right
右下|Bottom right
当前课件|Current slide
放大课件|Enlarge slide
返回同屏|Back to workspace
上一页|Previous
下一页|Next
纯讲稿模式|Script only
课件制作建议|Slide guidelines
课件完整显示，讲稿不进入未来导出的成片。|Slides keep their aspect ratio. The script is not included in the video.
保持原比例显示，不拉伸；素材仅在本机处理。|Keep the original aspect ratio. Media stays on this computer.
还没有课件图片|No slides yet
点击这里导入课件|Import slides here
尚无课件|No slides
设备已关闭|Devices off
摄像头与麦克风已关闭|Camera and microphone are off
预览裁方，原始视频保留完整矩形|Square preview; the original video keeps the full frame.
设置录制保存目录|Recording folder
摄像头|Camera
麦克风|Microphone
系统默认|System default
音量|Level
尚未开启设备|Devices not connected
开始录制|Start recording
暂停录制|Pause recording
继续录制|Resume recording
结束并保存|Stop and save
取消录制|Discard recording
待机|Idle
准备中|Preparing
录制中|Recording
已暂停|Paused
已保存|Saved
已取消|Discarded
取消中|Discarding
保存并转换MP4中|Saving and converting to MP4
成片方向|Output format
竖屏 1080×1920|Portrait 1080×1920
横屏 1920×1080|Landscape 1920×1080
合成课件＋真人|Render slides + camera
导入剪映美颜视频|Import enhanced video
人像来源|Camera source
原始录像|Original video
美颜录像|Enhanced video
已确认只做美颜，未剪辑或变速|I confirm only beauty adjustments, with no cuts or speed changes
回看美颜视频|Review enhanced video
开始提词|Start prompter
暂停提词|Pause prompter
回到稿首|Back to start
全屏工作台|Full screen
空格：提词启停 · 左右键：翻页 · ⌘S：保存|Space: prompter · Arrow keys: slides · ⌘S: save
编辑讲稿|Edit script
文字颜色（选中文字改色，或继续输入）|Text color (apply to selection or new text)
取消|Cancel
保存修改|Save changes
打开录像|Open video
另存视频|Save video as
打开保存文件夹|Open recording folder
录制已保存|Recording saved
录制异常，已保留数据|Recording failed; captured data retained
本机浏览器版默认保存到项目 recordings 文件夹，可直接开始录制|Recordings save to the local recordings folder. You can start now.
导入讲稿和课件，开始准备你的课程。|Import your script and slides to prepare a lesson.
已自动保存到本机。可点击“保存项目”导出可搬移的项目文件。|Autosaved locally. Save the project file to move it to another computer.
已恢复上次自动保存的项目|Restored the last autosaved project
已导出当前保存的讲稿（Markdown）|Exported the saved script as Markdown
已回到整篇讲稿开头|Returned to the start of the script
已回到整篇讲稿开头，继续提词|Returned to the script start; prompter continues
整篇讲稿已到末尾|End of script
正在准备录制并连接摄像头、麦克风…|Preparing recording and connecting camera and microphone…
正在合成，请稍候…|Rendering, please wait…
正在请求摄像头和麦克风，可点击取消录制放弃|Requesting camera and microphone. Discard recording to cancel.
设备已连接，正在准备录制。结束或取消录制后自动关闭设备。|Devices connected. They close automatically when recording stops or is discarded.
已取消录制，本次视频和时间轴不保存，设备已关闭。|Recording discarded. No video or timeline saved; devices are off.
请先回看导入视频并勾选确认，再切换美颜录像。|Review the imported video and confirm before switching to the enhanced source.
请先回看并确认美颜视频未改变时间轴|Review the enhanced video and confirm that its timeline is unchanged
请查看下方提示|See the message below
本机浏览器版自动保存到项目 recordings 文件夹；桌面版可自定义目录。|The local browser version uses the recordings folder. Use the desktop app to choose another folder.
请结束录制后再调整课件|Stop recording before changing slides
请结束录制后再导入课件|Stop recording before importing slides
录制已开始，请结束后重新导入课件|Recording has started. Stop it before importing slides again.
最多支持 500 张课件|A maximum of 500 slides is supported
请使用小于 20MB 的 PNG 或 JPG 图片|Use PNG or JPG images smaller than 20 MB
讲稿超过 5MB|The script exceeds 5 MB
图片读取失败|Could not read the image
编码器异常|Encoder error
未收到视频数据，本次没有成功生成录像|No video data received; no recording was created
写盘积压超过 32MB，已停止录制|Disk queue exceeded 32 MB; recording stopped
摄像头或麦克风已断开|Camera or microphone disconnected
无法连接摄像头或麦克风，请检查设备和系统权限后重试|Cannot connect to the camera or microphone. Check devices and system permissions.
此环境不支持 WebM 音视频录制|This environment does not support WebM recording
正在连接设备|Connecting devices
当前录制正在处理|Recording is being processed
点击后连接设备并开始录制|Connect devices and start recording
新建会清空当前工作台。请确认已保存项目，是否继续？|Create a new project? Save your current project first.
打开项目会替换当前工作台。请确认当前项目已保存，是否继续？|Open another project? Save your current project first.
录制尚未保存|The recording has not been saved
（可更改）|(changeable)
（本次打开期间沿用）|(used for this session)`.split('\n').map(l=>l.split('|')));
dictionary.set('还没有讲稿。\n导入或粘贴逐字稿后，这里显示全部内容。','No script yet.\nImport or paste a script to see the full text here.');
dictionary.set('建议 16:9 横版，导出 1920×1080 PNG，每页一张。也支持 JPG，单张不超过20MB，最多500张。','Use 16:9 landscape slides exported as 1920×1080 PNG, one image per slide. JPG is also supported; up to 20 MB per image and 500 slides.');
dictionary.set('按 001.png、002.png 编号。文字和图表标签尽量大而清楚；竖屏发布时横版课件会缩小，建议正文28–32磅起，并用手机预览确认可读性。','Name slides 001.png, 002.png, etc. Use large, clear text and chart labels. Landscape slides shrink in portrait video; start with 28–32 pt body text and check readability on a phone.');
dictionary.set('按标题或空行拆分段落，也可用 <!-- page --> 指定分页。原始 Markdown 文件不会被修改。','Headings or blank lines separate sections. You can also use <!-- page -->. The original Markdown file is not overwritten.');
dictionary.set('已生成项目 JSON（讲稿、课件和绑定，不含视频）。录像请查看录制保存结果。','Project JSON exported (script, slides and settings; no video). See the recording results for your video.');
dictionary.set('打开录像 original.webm','Open recorded video');dictionary.set('保存视频 original.webm','Save recorded video');dictionary.set('显示镜头','Show camera');dictionary.set('设备已连接，但镜头预览尚未播放。请点击“显示镜头”。','Devices are connected but preview playback is blocked. Click Show camera.');
for(const [zh,en]of Object.entries({'帧率发生变化，请回看确认口型和画面同步':'Frame rate changed; review lip sync and timing.','可能为可变帧率，请回看同步':'Possible variable frame rate; review synchronization.','美颜视频无声音，合成仍使用原始录音':'No audio in enhanced video; original audio will be used.','未找到视频轨':'No video track found','请先完成本次录制':'Finish this recording first','请先完成录制':'Finish recording first','请先结束并保存录制':'Stop and save the recording first','尚无美颜视频':'No enhanced video imported','尚无录像':'No saved video','尚无已保存录制':'No saved recording','起始时间戳差异超过0.2秒，请检查导出设置':'Start timestamps differ by over 0.2 s. Check export settings.','衍生素材路径无效':'Invalid enhanced-video location','美颜视频超过2GB':'Enhanced video exceeds 2 GB','完整逐字稿':'Full script','字号数值':'Font size value','速度数值':'Scroll speed value','讲稿宽度数值':'Script width value','讲稿编辑器':'Script editor','项目名称':'Project name','无法启用自动保存，请手动保存项目':'Autosave is unavailable. Save your project manually.','自动保存数据无法恢复，请打开已保存的项目文件':'Cannot restore autosave. Open a saved project file.','本次录制没有课件快照，请导入课件后重新录制':'No slide snapshot for this recording. Import slides and record again.','请先导入美颜视频':'Import an enhanced video first','录像时长无效':'Invalid recording duration','课件素材无效':'Invalid slide image','合成文件检查未通过':'Rendered video validation failed','项目格式不正确或版本不受支持':'Invalid or unsupported project file'}))dictionary.set(zh,en);
dictionary.set('示例','Example');dictionary.set('加载示例会替换当前工作台，请先保存项目。继续？','Loading the example replaces this workspace. Save your project first. Continue?');
const prefixes={'录制异常：':'Recording error: ','保存失败：':'Save failed: ','打开失败：':'Open failed: ','导入失败：':'Import failed: ','合成失败：':'Render failed: ','无法列出设备：':'Cannot list devices: ','选择目录失败：':'Folder selection failed: ','读取默认保存位置失败：':'Cannot read recording folder: ','无法打开录像：':'Cannot open video: ','无法打开保存目录：':'Cannot open recording folder: ','成片已保存：':'Rendered video saved: ','录制已保存：':'Recording saved: ','保存目录：':'Recording folder: ','视频：':'Video: ','删除课件 ':'Remove slide ','MP4转换失败，已保留WebM：':'MP4 conversion failed; WebM retained: ','设备开启失败：':'Device connection failed: ','自动保存失败：':'Autosave failed: ','无法进入全屏：':'Cannot enter full screen: '};
export function translate(text){if(language==='zh')return text;const lead=text.match(/^\s*/)[0],trail=text.match(/\s*$/)[0],t=text.trim();if(dictionary.has(t))return lead+dictionary.get(t)+trail;for(const[k,v]of Object.entries(prefixes))if(t.startsWith(k))return lead+v+translate(t.slice(k.length))+trail;for(const[zh,en]of dictionary){if(t.startsWith(zh+' · '))return en+t.slice(zh.length)}if(/^设备 \d+$/.test(t))return t.replace('设备','Device');if(t.startsWith('Error invoking remote method')&&t.includes('Error: ')){const i=t.indexOf('Error: ')+7;return t.slice(0,i)+translate(t.slice(i))}const mismatch=t.match(/^美颜视频时长([\d.]+)秒，原始([\d.]+)秒。请勿在剪映中裁剪或变速$/);if(mismatch)return `Enhanced video is ${mismatch[1]} s; original is ${mismatch[2]} s. Do not trim or change speed in Jianying.`;if(t.startsWith('录课工作台 ·'))return t.replace('录课工作台','Recording studio');if(t.startsWith('已拆分为 '))return 'Script updated. The full script is shown.';if(t.startsWith('已追加 ')){const n=t.match(/\d+/g);return `Added ${n?.[0]} slides; ${n?.[1]} total. Drag to reorder; × removes a slide.`}if(t.startsWith('正在导入 '))return 'Importing slides…';if(t.startsWith('导入中 '))return t.replace('导入中','Importing');if(t.startsWith('设备已开启 ·'))return t.replace('设备已开启','Devices connected');const imported=t.match(/^已导入 ([\d.]+)秒 · (\d+)×(\d+)。(.*) 请回看确认同步后切换美颜录像。$/);if(imported)return `Imported ${imported[1]} s · ${imported[2]}×${imported[3]}. ${imported[4].split('；').map(translate).join('; ')} Review synchronization before switching to the enhanced source.`;if(t.startsWith('已导入 ')&&t.includes('秒 ·'))return t.replace('已导入','Imported').replace('秒 ·','s ·').replace('请回看确认同步后切换美颜录像。','Review sync before switching to the enhanced source.');return text}
export function initLanguage(){try{language=localStorage.getItem('jc-ui-language')==='zh'?'zh':'en'}catch{}const label=document.createElement('label');label.className='language-switch';label.innerHTML='<span>语言</span><select id="language" aria-label="Interface language"><option value="zh">简体中文</option><option value="en">English</option></select>';document.querySelector('header').append(label);const select=label.querySelector('select');select.value=language;const originals=new WeakMap(),attrs=new WeakMap();function excluded(node){return node.parentElement?.closest('#script-text,.reader:not(.empty),.pages .slide-select,#record-result-path,#compose-result[data-file-path],.language-switch')}
function visit(){const languageLabel=label.querySelector('span'),caption=language==='en'?'Language':'语言';if(languageLabel.textContent!==caption)languageLabel.textContent=caption;const walker=document.createTreeWalker(document.getElementById('app'),NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){if(excluded(n)||['SCRIPT','STYLE'].includes(n.parentElement?.tagName))continue;const old=originals.get(n);let source=old&&n.nodeValue===old.rendered?old.source:n.nodeValue;const out=translate(source);originals.set(n,{source,rendered:out});if(n.nodeValue!==out)n.nodeValue=out}for(const e of document.querySelectorAll('[title],[aria-label]')){if(e.closest('#script-text'))continue;let saved=attrs.get(e)||{};for(const key of['title','aria-label']){if(!e.hasAttribute(key))continue;const v=e.getAttribute(key),old=saved[key],source=old&&v===old.out?old.source:v,out=translate(source);saved[key]={source,out};if(v!==out)e.setAttribute(key,out)}attrs.set(e,saved)}document.documentElement.lang=language==='en'?'en':'zh-CN'}let pending=false;new MutationObserver(()=>{if(!pending){pending=true;queueMicrotask(()=>{pending=false;visit()})}}).observe(document.getElementById('app'),{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['title','aria-label','class']});select.onchange=()=>{language=select.value;try{localStorage.setItem('jc-ui-language',language)}catch{}visit();window.recordingDisk?.setLanguage?.(language)};const confirm=window.confirm.bind(window);window.confirm=message=>confirm(translate(message));visit();window.recordingDisk?.setLanguage?.(language)}
