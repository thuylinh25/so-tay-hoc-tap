// Bộ chạy & chấm code cho Practice lộ trình Automation — chạy hoàn toàn trong trình duyệt.
//
// - js / ts / pm: chạy trong Web Worker tạo từ Blob (tách khỏi trang, terminate() khi quá giờ
//   nên vòng lặp vô hạn không treo trang). TS được bỏ kiểu bằng sucrase (giữ nguyên số dòng).
// - dom / html / css: chạy trong iframe sandbox="allow-scripts" (không allow-same-origin),
//   trang mẫu (fixture) + code người học + test, báo kết quả qua postMessage.
//
// Phần "mở đầu" (prelude) luôn nằm cùng dòng 1 với code người học, nên số dòng lỗi
// trình duyệt báo khớp đúng số dòng trong ô soạn thảo.
//
// API cho phần test (biến toàn cục, tiền tố __ để không đụng tên người học đặt):
//   __t(tên, fn)            đăng ký một test (fn có thể async)
//   __eq(nhận, cần, ghi chú) so sánh sâu (thứ tự khoá object không quan trọng)
//   __ok(điều kiện, thông báo)
//   __throws(fn, thông báo)  fn phải ném lỗi
//   __pmRun(response)        (chỉ bài pm) chạy script Postman của người học với một response giả,
//                            trả về [{ name, ok, message }] — kết quả các pm.test

export type RunKind = 'js' | 'ts' | 'pm' | 'dom' | 'html' | 'css';

export interface TestResult {
  name: string;
  ok: boolean;
  message?: string;
}

export interface RunReport {
  tests: TestResult[];
  logs: string[];
  /** Lỗi chặn cả bài (cú pháp, lỗi lúc chạy ở cấp ngoài cùng, quá giờ). */
  error?: string;
  /** Dòng (từ 1) trong code người học gây lỗi, nếu đoán được. */
  errLine?: number;
  timedOut?: boolean;
}

const TIMEOUT_MS = 3000;

/** Prelude một dòng. `post` là biểu thức JS gửi một object ra ngoài. */
function prelude(post: string): string {
  return [
    'var __rt=(function(){',
    'var tests=[],logs=[],broken=false;',
    'function sk(v){if(Array.isArray(v))return v.map(sk);if(v&&typeof v==="object"&&!(v instanceof Date)){var o={};Object.keys(v).sort().forEach(function(k){o[k]=sk(v[k])});return o}return v}',
    'function fmt(v){if(typeof v==="string")return JSON.stringify(v);if(v===undefined)return "undefined";if(typeof v==="function")return "[function]";if(typeof v==="number"&&isNaN(v))return "NaN";try{return JSON.stringify(sk(v))}catch(e){return String(v)}}',
    'function show(v){return typeof v==="string"?v:fmt(v)}',
    'function lg(){if(logs.length<200)logs.push([].map.call(arguments,show).join(" "))}',
    'console.log=lg;console.info=lg;console.warn=lg;console.error=lg;console.table=lg;',
    'function A(m){var e=new Error(m);e.__a=1;return e}',
    'return{fmt:fmt,',
    'test:function(n,f){tests.push([n,f])},',
    'eq:function(a,b,m){if(fmt(a)!==fmt(b))throw A((m?m+" — ":"")+"nhận "+fmt(a)+", cần "+fmt(b))},',
    'ok:function(c,m){if(!c)throw A(m||"điều kiện sai")},',
    'throws:function(f,m){var t=false;try{f()}catch(e){t=true}if(!t)throw A(m||"cần ném lỗi nhưng không ném")},',
    'fail:function(msg,line){broken=true;' + post.replace('$', '{type:"error",message:msg,line:line,logs:logs}') + '},',
    'isBroken:function(){return broken},',
    'run:async function(){if(broken)return;var res=[];for(var i=0;i<tests.length;i++){var t=tests[i];try{await t[1]();res.push({name:t[0],ok:true})}catch(e){res.push({name:t[0],ok:false,message:(e&&e.message)||String(e),stack:e&&!e.__a?e.stack:(typeof self!=="undefined"&&self.__pmErrStack)||undefined})}}',
    post.replace('$', '{type:"done",tests:res,logs:logs}') + '}',
    '}})();',
    'var __t=__rt.test,__eq=__rt.eq,__ok=__rt.ok,__throws=__rt.throws;',
  ].join('');
}

/** Bộ giả lập pm (Postman sandbox) tối giản: pm.test, pm.expect (kiểu Chai), pm.response, pm.environment. Một dòng. */
const PM_PRELUDE = [
  'function __expect(v){var neg=false,deep=false;var p;',
  'function isR(x){return !!(x&&x.__isResp)}',
  'function chk(c,m){if(neg?c:!c)throw new Error("AssertionError: expected "+(isR(v)?"response "+v.code:__rt.fmt(v))+(neg?" not ":" ")+m)}',
  'function code(lo,hi,m){chk(isR(v)&&v.code>=lo&&v.code<=hi,m)}',
  'function same(a,b){return __rt.fmt(a)===__rt.fmt(b)}',
  'var CHAIN=["to","be","been","is","that","which","and","has","have","with","at","of","same","does","but","all","any","own","nested","itself","also","still"];',
  'var G={not:function(){neg=!neg},deep:function(){deep=true},',
  'ok:function(){if(isR(v))code(200,299,"to be ok (2xx)");else chk(!!v,"to be truthy")},',
  'success:function(){code(200,299,"to be success (2xx)")},error:function(){code(400,599,"to be error (4xx/5xx)")},',
  'clientError:function(){code(400,499,"to be clientError (4xx)")},serverError:function(){code(500,599,"to be serverError (5xx)")},',
  'badRequest:function(){code(400,400,"to be badRequest (400)")},unauthorized:function(){code(401,401,"to be unauthorized (401)")},forbidden:function(){code(403,403,"to be forbidden (403)")},notFound:function(){code(404,404,"to be notFound (404)")},',
  'json:function(){var j=false;if(isR(v)){try{v.json();j=true}catch(e){}}chk(j,"to be json")},',
  'true:function(){chk(v===true,"to be true")},false:function(){chk(v===false,"to be false")},null:function(){chk(v===null,"to be null")},undefined:function(){chk(v===undefined,"to be undefined")},',
  'NaN:function(){chk(typeof v==="number"&&isNaN(v),"to be NaN")},exist:function(){chk(v!==null&&v!==undefined,"to exist")},',
  'empty:function(){chk(v!=null&&(typeof v==="string"||Array.isArray(v)?v.length===0:typeof v==="object"&&Object.keys(v).length===0),"to be empty")}};',
  'function eqF(x){if(deep)chk(same(v,x),"to deeply equal "+__rt.fmt(x));else chk(v===x,"to equal "+__rt.fmt(x))}',
  'function typeF(t){var a=Array.isArray(v)?"array":v===null?"null":typeof v;chk(a===String(t).toLowerCase(),"to be a "+t)}',
  'function incF(x){var c=typeof v==="string"?v.indexOf(x)>=0:Array.isArray(v)?v.some(function(y){return deep||(x&&typeof x==="object")?same(y,x):y===x}):(v&&typeof v==="object"&&x&&typeof x==="object"?Object.keys(x).every(function(k){return same(v[k],x[k])}):false);chk(c,"to include "+__rt.fmt(x))}',
  'function lenF(n){chk(v!=null&&v.length===n,"to have length "+n)}',
  'var M={equal:eqF,equals:eqF,eq:eqF,eql:function(x){chk(same(v,x),"to deeply equal "+__rt.fmt(x))},eqls:function(x){chk(same(v,x),"to deeply equal "+__rt.fmt(x))},',
  'a:typeF,an:typeF,',
  'above:function(x){chk(v>x,"to be above "+x)},gt:function(x){chk(v>x,"to be above "+x)},greaterThan:function(x){chk(v>x,"to be above "+x)},',
  'below:function(x){chk(v<x,"to be below "+x)},lt:function(x){chk(v<x,"to be below "+x)},lessThan:function(x){chk(v<x,"to be below "+x)},',
  'least:function(x){chk(v>=x,"to be at least "+x)},gte:function(x){chk(v>=x,"to be at least "+x)},greaterThanOrEqual:function(x){chk(v>=x,"to be at least "+x)},',
  'most:function(x){chk(v<=x,"to be at most "+x)},lte:function(x){chk(v<=x,"to be at most "+x)},lessThanOrEqual:function(x){chk(v<=x,"to be at most "+x)},',
  'within:function(a,b){chk(v>=a&&v<=b,"to be within "+a+".."+b)},',
  'include:incF,includes:incF,contain:incF,contains:incF,string:function(s){chk(typeof v==="string"&&v.indexOf(s)>=0,"to contain string "+__rt.fmt(s))},',
  'members:function(arr){chk(Array.isArray(v)&&v.length===arr.length&&arr.every(function(x){return v.some(function(y){return same(x,y)})}),"to have members "+__rt.fmt(arr))},',
  'property:function(k,x){var h=v!=null&&k in Object(v);if(arguments.length>1){chk(h&&same(v[k],x),"to have property "+k+" = "+__rt.fmt(x));return}chk(h,"to have property "+k);return __expect(h?v[k]:undefined)},',
  'keys:function(){var ks=[].concat.apply([],arguments);chk(v!=null&&ks.every(function(k){return Object.prototype.hasOwnProperty.call(v,k)}),"to have keys "+ks.join(", "))},',
  'lengthOf:lenF,length:lenF,',
  'oneOf:function(arr){chk(arr.some(function(y){return same(y,v)}),"to be one of "+__rt.fmt(arr))},',
  'match:function(re){chk(re.test(String(v)),"to match "+re)},',
  'instanceOf:function(C){chk(v instanceof C,"to be an instance of "+(C&&C.name))},',
  'status:function(c){if(typeof c==="number")chk(isR(v)&&v.code===c,"to have status "+c);else chk(isR(v)&&v.status===c,"to have status "+__rt.fmt(c))},',
  'header:function(h,x){chk(isR(v)&&v.headers.has(h)&&(arguments.length<2||v.headers.get(h)===x),"to have header "+h+(arguments.length>1?" = "+x:""))},',
  'jsonBody:function(path){var j;try{j=v.json()}catch(e){}if(!arguments.length){chk(j!==undefined,"to have json body");return}var cur=j;String(path).split(".").forEach(function(k){cur=cur==null?undefined:cur[k]});chk(cur!==undefined,"to have json body path "+path)},',
  'body:function(x){chk(isR(v)&&(arguments.length?v.text()===(typeof x==="string"?x:JSON.stringify(x)):v.text().length>0),"to have body")},',
  'responseTime:function(){return __expect(isR(v)?v.responseTime:undefined)}};',
  'p=new Proxy(function(){},{get:function(t,k){if(typeof k!=="string"||k==="then")return undefined;',
  'if(CHAIN.indexOf(k)>=0)return p;if(Object.prototype.hasOwnProperty.call(G,k)){G[k]();return p}',
  'if(Object.prototype.hasOwnProperty.call(M,k))return function(){var r=M[k].apply(null,arguments);return r===undefined?p:r};',
  'throw new Error("pm.expect: \\""+k+"\\" chưa được trình chạy thử hỗ trợ — hãy viết theo cách khác")}});',
  'return p}',
  'function __pmRun(R){var res=[];var first=(self.__pmRunN=(self.__pmRunN||0)+1)===1;function keep(e){if(first&&e&&String(e.message).indexOf("AssertionError")!==0)self.__pmErrStack=self.__pmErrStack||e.stack}var env={};var hdr=R.headers||{"Content-Type":"application/json; charset=utf-8"};',
  'var headers={get:function(k){var f=Object.keys(hdr).find(function(x){return x.toLowerCase()===String(k).toLowerCase()});return f?hdr[f]:undefined},has:function(k){return headers.get(k)!==undefined}};',
  'var body=typeof R.body==="string"?R.body:JSON.stringify(R.body);',
  'var resp={__isResp:true,code:R.code,status:R.status||"",responseTime:R.time||100,headers:headers,json:function(){return JSON.parse(body)},text:function(){return body}};',
  'Object.defineProperty(resp,"to",{get:function(){return __expect(resp)}});',
  'var store=function(o){return{get:function(k){return o[k]},set:function(k,x){o[k]=x},unset:function(k){delete o[k]},has:function(k){return k in o},clear:function(){Object.keys(o).forEach(function(k){delete o[k]})}}};',
  'var pm={response:resp,expect:__expect,environment:store(env),collectionVariables:store({}),globals:store({}),variables:store(env),',
  'test:function(n,f){try{f();res.push({name:n,ok:true})}catch(e){keep(e);res.push({name:n,ok:false,message:(e&&e.message)||String(e)})}}};',
  'try{__user(pm)}catch(e){keep(e);res.push({name:"(lỗi khi chạy script)",ok:false,message:(e&&e.message)||String(e)})}',
  'res.env=env;return res}',
].join('');

/** Dòng lỗi lấy từ stack (frame đầu tiên rơi vào phạm vi code người học). */
function lineFromStack(stack: string | undefined, offset: number, userLines: number, col1: number): number | undefined {
  if (!stack) return undefined;
  for (const m of stack.matchAll(/:(\d+):(\d+)\)?\s*$/gm)) {
    const line = Number(m[1]) - offset + 1;
    // Dòng 1 dùng chung với prelude: chỉ tính khi cột nằm sau phần prelude.
    if (line === 1 && Number(m[2]) <= col1) continue;
    if (line >= 1 && line <= userLines) return line;
  }
  return undefined;
}

let sucrasePromise: Promise<typeof import('sucrase')> | null = null;

async function stripTypes(code: string): Promise<{ code: string } | { error: string; line?: number }> {
  sucrasePromise ??= import('sucrase');
  const { transform } = await sucrasePromise;
  try {
    return { code: transform(code, { transforms: ['typescript'], disableESTransforms: true }).code };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    const m = msg.match(/\((\d+):\d+\)/);
    return { error: `Lỗi cú pháp: ${msg.replace(/\s*\(\d+:\d+\)\s*$/, '')}`, line: m ? Number(m[1]) : undefined };
  }
}

type Msg = { type: 'done'; tests: (TestResult & { stack?: string })[]; logs: string[] } | { type: 'error'; message: string; line?: number; logs: string[] };

function finish(msg: Msg, offset: number, userLines: number, col1: number): RunReport {
  if (msg.type === 'error') {
    const line = msg.line != null ? msg.line - offset + 1 : undefined;
    return { tests: [], logs: msg.logs ?? [], error: msg.message, errLine: line != null && line >= 1 && line <= userLines ? line : undefined };
  }
  let errLine: number | undefined;
  const tests = msg.tests.map(({ stack, ...t }) => {
    if (!t.ok && errLine == null) errLine = lineFromStack(stack, offset, userLines, col1);
    return t;
  });
  return { tests, logs: msg.logs ?? [], errLine };
}

function runInWorker(source: string, offset: number, userLines: number, col1: number): Promise<RunReport> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
    const worker = new Worker(url);
    let settled = false;
    const done = (r: RunReport) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(r);
    };
    const timer = setTimeout(
      () => done({ tests: [], logs: [], error: `Code chạy quá ${TIMEOUT_MS / 1000} giây nên đã bị dừng — kiểm tra vòng lặp vô hạn hoặc Promise không bao giờ xong.`, timedOut: true }),
      TIMEOUT_MS,
    );
    worker.onmessage = (e: MessageEvent<Msg>) => done(finish(e.data, offset, userLines, col1));
    worker.onerror = (e: ErrorEvent) => {
      e.preventDefault();
      const line = e.lineno ? e.lineno - offset + 1 : undefined;
      done({ tests: [], logs: [], error: e.message || 'Lỗi khi chạy code.', errLine: line != null && line >= 1 && line <= userLines ? line : undefined });
    };
  });
}

function runInFrame(html: string, offset: number, userLines: number, col1: number): Promise<RunReport> {
  return new Promise((resolve) => {
    const runId = Math.random().toString(36).slice(2);
    const frame = document.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.style.cssText = 'position:fixed;left:-10000px;top:0;width:1024px;height:768px;border:0;visibility:hidden';
    let settled = false;
    const done = (r: RunReport) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      window.removeEventListener('message', onMsg);
      frame.remove();
      resolve(r);
    };
    const onMsg = (e: MessageEvent) => {
      if (e.source !== frame.contentWindow) return;
      const d = e.data as (Msg & { __run?: string }) | null;
      if (!d || d.__run !== runId) return;
      done(finish(d, offset, userLines, col1));
    };
    const timer = setTimeout(
      () => done({ tests: [], logs: [], error: `Code chạy quá ${TIMEOUT_MS / 1000} giây nên đã bị dừng — kiểm tra vòng lặp vô hạn.`, timedOut: true }),
      TIMEOUT_MS,
    );
    window.addEventListener('message', onMsg);
    frame.srcdoc = html.replaceAll('__RUN_ID__', runId);
    document.body.appendChild(frame);
  });
}

/**
 * Chèn kiểm tra vào đầu thân mỗi vòng lặp for / while / do có ngoặc nhọn (cùng dòng, không đổi số dòng).
 * Cần cho iframe: không như Worker, một vòng lặp vô hạn trong iframe không dừng được từ bên ngoài
 * và làm kẹt luôn các lần chạy sau.
 */
export function guardLoops(code: string): string {
  const GUARD = '__lg();';
  let out = '';
  let i = 0;
  const n = code.length;
  const isId = (c: string | undefined) => !!c && /[\w$.]/.test(c);
  const skipString = (q: string, from: number) => {
    let j = from + 1;
    while (j < n && code[j] !== q) {
      if (code[j] === '\\') j++;
      j++;
    }
    return j + 1;
  };
  const skipWs = (from: number) => {
    let j = from;
    while (j < n && /\s/.test(code[j])) j++;
    return j;
  };
  while (i < n) {
    const c = code[i];
    if (c === '/' && code[i + 1] === '/') {
      const j = code.indexOf('\n', i);
      const end = j < 0 ? n : j;
      out += code.slice(i, end);
      i = end;
    } else if (c === '/' && code[i + 1] === '*') {
      const j = code.indexOf('*/', i + 2);
      const end = j < 0 ? n : j + 2;
      out += code.slice(i, end);
      i = end;
    } else if (c === '"' || c === "'" || c === '`') {
      const end = skipString(c, i);
      out += code.slice(i, end);
      i = end;
    } else if (!isId(code[i - 1]) && /^(for|while|do)(?![\w$])/.test(code.slice(i, i + 6))) {
      const kw = /^(for|while|do)/.exec(code.slice(i, i + 5))![1];
      let j = i + kw.length;
      if (kw !== 'do') {
        j = skipWs(j);
        if (code[j] !== '(') {
          out += code.slice(i, j);
          i = j;
          continue;
        }
        let depth = 0;
        for (; j < n; j++) {
          const ch = code[j];
          if (ch === '"' || ch === "'" || ch === '`') {
            j = skipString(ch, j) - 1;
          } else if (ch === '(') depth++;
          else if (ch === ')' && --depth === 0) {
            j++;
            break;
          }
        }
      }
      const k = skipWs(j);
      if (code[k] === '{') {
        out += code.slice(i, k + 1) + GUARD;
        i = k + 1;
      } else {
        out += code.slice(i, j);
        i = j;
      }
    } else {
      out += c;
      i++;
    }
  }
  return out;
}

const LOOP_GUARD_PRELUDE =
  'var __lg=(function(){var c=0,armed=false;return function(){if(!armed){armed=true;setTimeout(function(){c=0;armed=false},0)}if(++c>5e6)throw new Error("Vòng lặp chạy quá 5 triệu lần trong một lượt (có thể vô hạn) nên đã bị dừng.")}})();';

/** Chặn chuỗi </script trong code người học để không cắt ngang thẻ script của trang chạy. */
const escScript = (s: string) => s.replace(/<\/(script)/gi, '<\\/$1');

const FRAME_POST = 'parent.postMessage(Object.assign({__run:"__RUN_ID__"},$),"*")';

export interface RunInput {
  kind: RunKind;
  code: string;
  tests: string;
  /** HTML trang mẫu cho dom / css. */
  fixture?: string;
}

/** Mã nguồn Worker cho js / ts (đã bỏ kiểu) / pm. Code người học bắt đầu ở dòng 1. */
export function buildWorkerSource(kind: 'js' | 'ts' | 'pm', body: string, tests: string): { source: string; col1: number } {
  const head =
    prelude('self.postMessage($)') +
    'self.onerror=function(m,s,l){__rt.fail(String(m),l);return true};self.onunhandledrejection=function(e){__rt.fail("Promise bị từ chối: "+((e.reason&&e.reason.message)||e.reason))};' +
    (kind === 'pm' ? PM_PRELUDE + 'function __user(pm){' : '');
  return { source: head + body + '\n' + (kind === 'pm' ? '}\n' : '') + ';\n' + tests + '\n;__rt.run();', col1: head.length };
}

/** Trang chạy trong iframe cho dom / css / html; offset = dòng của trang ứng với dòng 1 code người học. */
export function buildFrameHtml(kind: 'dom' | 'css' | 'html', code: string, tests: string, fixture = ''): { html: string; offset: number; userLines: number } {
  const pre = prelude(FRAME_POST);
  const errHook = 'window.onerror=function(m,s,l){__rt.fail(String(m),l);return true};';
  if (kind === 'dom') {
    // Prelude ở thẻ script riêng (chạy trước) để lỗi cú pháp trong code người học vẫn được window.onerror bắt.
    const top = `<!doctype html><html><head><meta charset="utf-8"><script>${pre}${errHook}${LOOP_GUARD_PRELUDE}</script></head><body>\n${fixture}\n<script>`;
    return {
      html: `${top}${escScript(guardLoops(code))}\n</script><script>${tests}\n;__rt.run();</script></body></html>`,
      offset: top.split('\n').length,
      userLines: code.split('\n').length,
    };
  }
  if (kind === 'css')
    return {
      html: `<!doctype html><html><head><meta charset="utf-8"><style>\n${code.replace(/<\/style/gi, '')}\n</style></head><body>\n${fixture}\n<script>${pre}${errHook}${tests}\n;__rt.run();</script></body></html>`,
      offset: -1e6,
      userLines: 0,
    };
  // html: code người học là nội dung <body>
  return {
    html: `<!doctype html><html><head><meta charset="utf-8"></head><body>\n${code}\n<script>${pre}${errHook}${tests}\n;__rt.run();</script></body></html>`,
    offset: -1e6,
    userLines: 0,
  };
}

/**
 * Worker chạy script thường (không phải module): bỏ từ khoá `export` và xoá các dòng `import`
 * còn sót (giữ nguyên số dòng) để người học dán code kiểu module vẫn chạy được.
 */
export function dropModuleSyntax(code: string): string {
  return code.replace(/^([ \t]*)export[ \t]+(default[ \t]+)?/gm, '$1').replace(/^[ \t]*import[ \t][^\n]*$/gm, '');
}

/** Chuẩn bị phần thân chạy trong Worker (TS: bỏ kiểu). */
export async function prepareBody(kind: 'js' | 'ts' | 'pm', code: string): Promise<{ body: string } | { error: string; line?: number }> {
  if (kind === 'pm') return { body: code };
  let body = code;
  if (kind === 'ts') {
    const r = await stripTypes(code);
    if ('error' in r) return r;
    body = r.code;
  }
  return { body: dropModuleSyntax(body) };
}

export async function runCode({ kind, code, tests, fixture = '' }: RunInput): Promise<RunReport> {
  if (kind === 'js' || kind === 'ts' || kind === 'pm') {
    const r = await prepareBody(kind, code);
    if ('error' in r) return { tests: [], logs: [], error: r.error, errLine: r.line };
    const { source, col1 } = buildWorkerSource(kind, r.body, tests);
    return runInWorker(source, 1, code.split('\n').length, col1);
  }
  const { html, offset, userLines } = buildFrameHtml(kind, code, tests, fixture);
  return runInFrame(html, offset, userLines, kind === 'dom' ? '<script>'.length : 0);
}

/** HTML xem trước (không chạy script) cho bài html / css / dom. */
export function previewHtml(kind: RunKind, code: string, fixture = ''): string {
  if (kind === 'html') return `<!doctype html><html><head><meta charset="utf-8"></head><body>${code}</body></html>`;
  if (kind === 'css') return `<!doctype html><html><head><meta charset="utf-8"><style>${code}</style></head><body>${fixture}</body></html>`;
  return `<!doctype html><html><head><meta charset="utf-8"></head><body>${fixture}</body></html>`;
}
