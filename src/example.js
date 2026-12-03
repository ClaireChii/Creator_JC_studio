import{freshProject,splitScript}from './model.js';
// Built locally from original text and canvas shapes. No user media or network requests.
export function exampleProject(){
 const p=freshProject();p.name='Example — A small idea';p.settings.font=22;
 p.script=`Welcome to this example lesson. Everything you see here is sample content. You can replace these slides and this script with your own material whenever you are ready.

Today, we will turn a small idea into a clear explanation. Start with one question: what should your audience remember when the lesson ends?

Move to the next slide. A simple lesson has three parts: one idea, one concrete example, and one useful next step. Keep each slide focused, and let your voice provide the detail.

You can pause while recording, edit your script, and continue when you feel ready. Try changing the font size or scrolling speed to find a comfortable reading pace.

On the final slide, bring the idea back to a single sentence. Clear explanations begin with a small idea and finish with something the audience can use.

This is the end of the example. Choose New project to start with a blank workspace, or import your own script and slide images. Happy recording!`;
 p.sections=splitScript(p.script);
 const slides=[['A small idea.','Make your next lesson clear and memorable.',['One question','One clear takeaway']],['Keep it simple.','Build an explanation in three steps.',['01  One idea','02  One example','03  One next step']],['Make it yours.','Your voice. Your pace. Your lesson.',['Import your slides','Edit your script','Start recording']]];
 p.slides=slides.map(([title,subtitle,lines],i)=>{const c=document.createElement('canvas');c.width=1920;c.height=1080;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,1920,1080);g.addColorStop(0,'#232943');g.addColorStop(1,'#101b2e');x.fillStyle=g;x.fillRect(0,0,1920,1080);x.fillStyle=['#c29cff','#62d1df','#f4bd79'][i];x.fillRect(120,240,12,490);x.font='600 26px sans-serif';x.fillText('JC STUDIO  /  EXAMPLE',170,150);x.font='bold 106px sans-serif';x.fillStyle='#f3f2ff';x.fillText(title,170,345);x.font='36px sans-serif';x.fillStyle='#b6c3df';x.fillText(subtitle,175,430);x.font='44px sans-serif';lines.forEach((s,j)=>x.fillText(s,175,570+j*90));x.font='26px sans-serif';x.fillText(`SAMPLE CONTENT ONLY                                      ${i+1} / 3`,175,960);return{name:`Example-${String(i+1).padStart(2,'0')}.png`,data:c.toDataURL('image/png')};});return p;
}
