export type RunnerAction='left'|'right'|'jump'|'slide';
export class RunnerInput {
 private queue:{action:RunnerAction;at:number}[]=[];
 private downAt:{x:number;y:number}|null=null;
 private keys:Record<string,RunnerAction>={ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right',ArrowUp:'jump',w:'jump',W:'jump',ArrowDown:'slide',s:'slide',S:'slide'};
 constructor(private target:HTMLElement,private onAction:(a:RunnerAction)=>void){target.addEventListener('pointerdown',this.pointerDown);target.addEventListener('pointerup',this.pointerUp);window.addEventListener('keydown',this.keyDown);}
 private pointerDown=(e:PointerEvent)=>{this.downAt={x:e.clientX,y:e.clientY};};
 private pointerUp=(e:PointerEvent)=>{if(!this.downAt)return;const dx=e.clientX-this.downAt.x,dy=e.clientY-this.downAt.y;this.downAt=null;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;this.push(Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'jump':'slide'));};
 private keyDown=(e:KeyboardEvent)=>{const a=this.keys[e.key];if(a){e.preventDefault();this.push(a);}};
 push(action:RunnerAction){const now=performance.now();this.queue.push({action,at:now});this.flush(now);}
 flush(now=performance.now()){this.queue=this.queue.filter(x=>now-x.at<=150);const item=this.queue.shift();if(item)this.onAction(item.action);}
 destroy(){this.target.removeEventListener('pointerdown',this.pointerDown);this.target.removeEventListener('pointerup',this.pointerUp);window.removeEventListener('keydown',this.keyDown);this.queue=[];}
}
