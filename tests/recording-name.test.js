import{test}from'node:test';import assert from'node:assert/strict';import{recordingName,safeCourseName,nextRecordingNumber}from'../src/recording-name.js';
test('Shanghai start time and zero padded number',()=>assert.equal(recordingName('因子正交化','2026-12-03T06:32:08Z',1),'因子正交化_20261203_143208_001'));
test('date rollover and numbers over 999',()=>assert.equal(recordingName('课程','2026-12-03T20:00:00Z',1000),'课程_20261204_040000_1000'));
test('safe filenames and fallback',()=>{assert.equal(safeCourseName('../a/b:*?'),'_a_b___');assert.equal(safeCourseName('...'),'未命名课程')});
test('number continues across timestamps and respects project history',()=>{assert.equal(nextRecordingNumber(['课程_20261202_120000_007','另一个_20261203_120000_099'],'课程',2),8);assert.equal(nextRecordingNumber([],'课程',11),11)});
