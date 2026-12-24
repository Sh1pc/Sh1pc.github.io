const log = []
const box = document.createElement('pre')
box.id = 'qa'
box.setAttribute('role', 'status')
box.style.cssText = 'position:fixed;left:0;bottom:0;z-index:99;background:#000;color:#0f0;font:12px monospace;margin:0;padding:4px;max-width:60vw;white-space:pre-wrap;pointer-events:none'
const show = () => {
  const W = document.documentElement.clientWidth
  const wide = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > W + 1 && getComputedStyle(e).position !== 'fixed' && !e.closest('.meter') }).slice(0, 6).map(e => e.tagName + '.' + e.className)
  let gl = ''
  try { const g = document.createElement('canvas').getContext('webgl2'); gl = g ? g.getParameter(g.RENDERER) : 'no webgl2' } catch (e) { gl = e.message }
  box.textContent = `w ${W} sw ${document.documentElement.scrollWidth} gl ${gl}\n${wide.join(' ')}\n${JSON.stringify(window.epsilonWall?.info || '')} ${['.hero h1','.lead','.play','.price .col','.how .col'].map(q=>{const e=document.querySelector(q);if(!e)return '';const r=e.getBoundingClientRect();return [r.left,r.top+scrollY,r.right,r.bottom+scrollY].map(Math.round).join(',')}).join(' | ')} vh ${innerHeight}\n${log.join('\n')}`
}
const add = m => { log.push(String(m).slice(0, 900)); show() }
for (const k of ['error', 'warn']) { const o = console[k]; console[k] = (...a) => { add(k + ' ' + a.map(x => x?.message || x).join(' ')); o(...a) } }
addEventListener('error', e => add('ERR ' + e.message + ' ' + (e.filename || '') + ':' + e.lineno), true)
addEventListener('unhandledrejection', e => add('REJ ' + e.reason))
document.documentElement.append(box)
setInterval(show, 1500)
