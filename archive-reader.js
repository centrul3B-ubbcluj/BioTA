/* Continuous, locally hosted PDF.js reading. Render only nearby pages to bound memory. */
(() => {
  const dialog=document.querySelector('#archive-reader');
  if(!dialog || typeof dialog.showModal!=='function')return;
  const $=s=>dialog.querySelector(s),scroll=$('.reader-scroll'),pages=$('.reader-pages'),status=$('.reader-status'),download=$('.reader-download'),close=$('.reader-close');
  const labels=dialog.dataset,base=new URL('./pdfjs/',document.baseURI);
  let engine,session=null,opener=null,frame=0;
  async function getEngine(){if(!engine){engine=await import(new URL('pdf.min.mjs',base));engine.GlobalWorkerOptions.workerSrc=new URL('pdf.worker.min.mjs',base).href;}return engine;}
  function announce(message){status.textContent=message;status.hidden=!message;}
  function schedule(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;update();});}
  function update(){const s=session;if(!s?.ready)return;const rect=scroll.getBoundingClientRect();const visible=[],near=[];
    for(let i=0;i<pages.children.length;i++){const r=pages.children[i].getBoundingClientRect();if(r.bottom>rect.top&&r.top<rect.bottom)visible.push(i);if(r.bottom>rect.top-rect.height*1.1&&r.top<rect.bottom+rect.height*1.1)near.push(i);}
    const keep=new Set(near);for(let i=0;i<s.slots.length;i++){const slot=s.slots[i];if(!keep.has(i)&&slot.canvas){slot.canvas.width=0;slot.canvas.height=0;slot.canvas.remove();slot.canvas=null;slot.width=0;}}
    s.queue=[...visible,...near.filter(i=>!visible.includes(i))].filter(i=>{const p=s.slots[i];return !p.busy&&!p.failed&&(!p.canvas||Math.abs(p.width-p.el.clientWidth)>3);});pump(s);
  }
  function pump(s){if(session!==s)return;while(s.active<2&&s.queue.length){let i=s.queue.shift();if(s.slots[i].busy)continue;render(s,i);}}
  async function render(s,i){const slot=s.slots[i];slot.busy=true;s.active++;
    try{const page=await s.pdf.getPage(i+1);if(session!==s)return;const cssWidth=slot.el.clientWidth;const unit=page.getViewport({scale:1});const scale=Math.min(cssWidth/unit.width*Math.min(window.devicePixelRatio||1,2),Math.sqrt(6000000/(unit.width*unit.height)));const viewport=page.getViewport({scale});const canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);canvas.setAttribute('aria-label',labels.page+' '+(i+1));canvas.setAttribute('role','img');slot.task=page.render({canvas,viewport});await slot.task.promise;slot.task=null;if(session!==s){canvas.width=0;return;}if(slot.canvas){slot.canvas.width=0;slot.canvas.height=0;slot.canvas.remove();}slot.el.replaceChildren(canvas);slot.canvas=canvas;slot.width=cssWidth;
    }catch(e){if(session===s&&e?.name!=='RenderingCancelledException'){slot.failed=true;slot.el.textContent=labels.error;console.warn('PDF page render failed',e);}}
    finally{slot.busy=false;s.active--;if(session===s){pump(s);schedule();}}
  }
  async function open(link){const s={ready:false,slots:[],queue:[],active:0,load:null,pdf:null};opener=link;session=s;pages.replaceChildren();download.href=link.href;download.download=new URL(link.href).pathname.split('/').pop();dialog.setAttribute('aria-label',link.dataset.title);dialog.showModal();document.body.classList.add('archive-reader-open');announce(labels.loading);close.focus();scroll.scrollTop=0;
    try{const pdfjs=await getEngine();if(session!==s)return;s.load=pdfjs.getDocument({url:link.href,wasmUrl:new URL('wasm/',base).href,iccUrl:new URL('iccs/',base).href,isEvalSupported:false});s.pdf=await s.load.promise;if(session!==s)return;
      const docs=await Promise.all(Array.from({length:s.pdf.numPages},(_,i)=>s.pdf.getPage(i+1)));if(session!==s)return;const frag=document.createDocumentFragment();for(const [i,page] of docs.entries()){const v=page.getViewport({scale:1});const el=document.createElement('div');el.className='reader-pdf-page';el.style.aspectRatio=`${v.width}/${v.height}`;el.setAttribute('aria-label',labels.page+' '+(i+1));frag.append(el);s.slots.push({el,busy:false,canvas:null,width:0,failed:false});}pages.append(frag);s.ready=true;announce('');scroll.scrollTop=0;schedule();
    }catch(e){if(session===s){announce(labels.error);console.warn('PDF load failed',e);}}
  }
  document.querySelectorAll('a[data-document]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();open(a);}));
  close.addEventListener('click',()=>dialog.close());scroll.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
  dialog.addEventListener('close',()=>{const s=session;session=null;if(s){s.slots.forEach(p=>{p.task?.cancel();if(p.canvas)p.canvas.width=0;});s.load?.destroy().catch(()=>{});}pages.replaceChildren();announce('');document.body.classList.remove('archive-reader-open');opener?.focus();});
})();
