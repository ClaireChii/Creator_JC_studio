import{test}from'node:test';import assert from'node:assert/strict';import{cleanMarkdown,splitScript,naturalSort,validateProject,freshProject}from'../src/model.js';
test('Markdown front matter and Obsidian aliases',()=>assert.equal(cleanMarkdown('---\ntitle: test\n---\n# 标题\n**你好** [[x|世界]]'),'标题\n你好 世界'));
test('heading and explicit page boundaries',()=>assert.deepEqual(splitScript('# 开场\n正文\n# 结尾\n总结'),['开场\n正文','结尾\n总结']));
test('natural image ordering',()=>assert.deepEqual(naturalSort([{name:'10.png'},{name:'2.png'},{name:'1.png'}]).map(f=>f.name),['1.png','2.png','10.png']));
test('reject invalid assets and future schema',()=>{assert.throws(()=>validateProject({...freshProject(),schema_version:2}));assert.throws(()=>validateProject({...freshProject(),slides:[{name:'a',data:'https://example.com'}]}));assert.equal(validateProject(freshProject()).schema_version,1)});
import{RecordingClock}from'../src/recording.js';
test('recording clock excludes pauses including events while paused',()=>{let now=0;const clock=new RecordingClock(()=>now);now=1000;assert.equal(clock.us(),1000000);clock.pause();now=4000;assert.equal(clock.us(),1000000);clock.resume();now=4500;assert.equal(clock.us(),1500000);clock.pause();clock.pause();now=7000;clock.resume();assert.equal(clock.us(),1500000)});
