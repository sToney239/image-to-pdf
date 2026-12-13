'use strict';

const translations = {
  zh: {
    title:'图片转 PDF', tag:'一个文件 · 离线使用', intro:'添加或粘贴多张图片，按顺序合成为一个多页 PDF。',
    language:'界面语言', auto:'自动', tool:'图片转换工具', zone:'点击选择 JPG 或 PNG 图片，也可拖入或粘贴图片',
    prompt:'拖入图片，或点击这里选择', formats:'支持 JPG / PNG', pasteBefore:'也可以在此页面按', pasteAfter:'粘贴截图或图片',
    addMore:'点击、拖入或继续粘贴图片以追加页面', save:'保存 PDF', clear:'清空',
    privacy:'图片只在当前浏览器处理，不上传。', transparency:'PNG 的透明背景会转换为白色。', footer:'默认按图片比例生成页面，也可切换为 A4（自动横/竖向）。',
    pageSizeLabel:'页面尺寸', sizeFit:'按图片原比例', sizeA4:'A4（自动横/竖向）',
    empty:'尚未选择图片', initial:'添加图片后可继续粘贴或追加，最后点击下方按钮保存。', reading:'正在读取图片…', generating:'正在生成 PDF…',
    ready:'PDF 已准备好，可以保存。', readyMulti:'已合成 {count} 页 PDF，可以保存。',
    skippedUnsupported:'部分无法读取或不支持的文件已跳过。', downloaded:'已发起 PDF 下载，请查看浏览器下载列表或保存对话框。',
    unsupported:'请选择 JPG 或 PNG 图片。', noImage:'没有找到 JPG 或 PNG 图片。', kept:'已保留现有图片。',
    noClipboard:'剪贴板里没有可读取的图片。请先截图，或复制图片本身，再回到页面粘贴。',
    failed:'转换失败：{reason}', invalid:'无法读取图片，请检查文件是否完整。', emptySize:'图片没有有效的尺寸。',
    tooLarge:'图片超过 5000 万像素，请缩小后重试。', noCanvas:'浏览器无法创建图片画布。', generic:'请换一张图片重试。',
    pasted:'粘贴图片', fallback:'图片', pixels:'{width} × {height} 像素',
    pageCount:'已添加 {count} 张图片 · 将生成 {count} 页 PDF',
    pageBadge:'第 {index} 页', moveLeft:'前移第 {index} 页', moveRight:'后移第 {index} 页', removePage:'移除第 {index} 页'
  },
  ja: {
    title:'画像を PDF に変換', tag:'単一ファイル · オフライン対応', intro:'画像を1枚以上追加または貼り付けて、順番に複数ページの PDF として保存します。',
    language:'表示言語', auto:'自動', tool:'画像変換ツール', zone:'クリックして JPG または PNG を選択、または画像をドロップ・貼り付け',
    prompt:'画像をドロップ、またはクリックして選択', formats:'JPG / PNG に対応', pasteBefore:'このページで', pasteAfter:'を押してスクリーンショットや画像を貼り付け',
    addMore:'クリック・ドロップ・貼り付けでページを追加', save:'PDF を保存', clear:'クリア',
    privacy:'画像はブラウザー内で処理され、アップロードされません。', transparency:'PNG の透明な背景は白に変換されます。', footer:'既定では画像の縦横比に合わせ、A4（自動縦横）への切り替えも可能です。',
    pageSizeLabel:'ページサイズ', sizeFit:'画像の縦横比に合わせる', sizeA4:'A4（自動縦横）',
    empty:'画像が選択されていません', initial:'画像を追加した後も続けて貼り付けでき、下のボタンで保存できます。', reading:'画像を読み込み中…', generating:'PDF を作成中…',
    ready:'PDF の準備ができました。保存できます。', readyMulti:'{count} ページの PDF が完成しました。保存できます。',
    skippedUnsupported:'非対応または読み込めないファイルはスキップされました。', downloaded:'PDF のダウンロードを開始しました。ダウンロード一覧または保存ダイアログをご確認ください。',
    unsupported:'JPG または PNG 画像を選択してください。', noImage:'JPG または PNG 画像が見つかりません。', kept:'現在の画像は保持されています。',
    noClipboard:'クリップボードに読み取れる画像がありません。スクリーンショットを撮るか、画像そのものをコピーしてから貼り付けてください。',
    failed:'変換できませんでした：{reason}', invalid:'画像を読み取れません。ファイルが破損していないかご確認ください。', emptySize:'画像のサイズが無効です。',
    tooLarge:'画像が5,000万画素を超えています。縮小してから再試行してください。', noCanvas:'ブラウザーで画像の処理領域を作成できません。', generic:'別の画像で再試行してください。',
    pasted:'貼り付けた画像', fallback:'画像', pixels:'{width} × {height} ピクセル',
    pageCount:'{count} 枚の画像を追加 · {count} ページの PDF を作成',
    pageBadge:'{index} ページ目', moveLeft:'{index} ページ目を前へ移動', moveRight:'{index} ページ目を後ろへ移動', removePage:'{index} ページ目を削除'
  },
  en: {
    title:'Image to PDF', tag:'ONE FILE · WORKS OFFLINE', intro:'Add or paste one or more images and save them as a multi-page PDF.',
    language:'Interface language', auto:'Auto', tool:'Image converter', zone:'Choose JPG or PNG images, or drop or paste images',
    prompt:'Drop images, or click to choose', formats:'Supports JPG / PNG', pasteBefore:'You can also press', pasteAfter:'on this page to paste screenshots or images',
    addMore:'Click, drop, or paste more images to add pages', save:'Save PDF', clear:'Clear',
    privacy:'Images stay in your browser and are never uploaded.', transparency:'Transparent PNG backgrounds become white.', footer:'Pages match each image by default, or can fit A4 with auto orientation.',
    pageSizeLabel:'Page size', sizeFit:'Match image', sizeA4:'A4 (auto orientation)',
    empty:'No image selected', initial:'Add one or more images, then use the button below to save.', reading:'Reading image…', generating:'Creating PDF…',
    ready:'Your PDF is ready to save.', readyMulti:'Your {count}-page PDF is ready to save.',
    skippedUnsupported:'Some unsupported or unreadable files were skipped.', downloaded:'PDF download started. Check your browser downloads or save dialog.',
    unsupported:'Please choose a JPG or PNG image.', noImage:'No JPG or PNG image was found.', kept:'Your existing images have been kept.',
    noClipboard:'No readable image was found in the clipboard. Take a screenshot or copy the image itself, then paste it on this page.',
    failed:'Conversion failed: {reason}', invalid:'The image could not be read. Check that the file is not damaged.', emptySize:'The image has no valid dimensions.',
    tooLarge:'This image exceeds 50 megapixels. Resize it and try again.', noCanvas:'Your browser could not create an image canvas.', generic:'Please try another image.',
    pasted:'Pasted image', fallback:'Image', pixels:'{width} × {height} pixels',
    pageCount:'{count} images · {count} PDF pages',
    pageBadge:'Page {index}', moveLeft:'Move page {index} earlier', moveRight:'Move page {index} later', removePage:'Remove page {index}'
  }
};

const zone = document.getElementById('zone'), input = document.getElementById('file'), pagesEl = document.getElementById('pages');
const info = document.getElementById('info'), status = document.getElementById('status'), save = document.getElementById('save'), clear = document.getElementById('clear'), languageSelect = document.getElementById('language'), pageSizeSelect = document.getElementById('pageSize');
let sessionGeneration = 0, pdfGeneration = 0, nextPageId = 1, pendingReads = 0, current = null, dragDepth = 0;
let pages = [], addQueue = Promise.resolve();
let statusState = { key:'initial', error:false, kept:false, skipped:false, count:0, reason:null };
let language = 'en', pageSize = 'fit', manualPageSize = false;
const storageKey = 'image-to-pdf-language';
const A4_SHORT = 595.28, A4_LONG = 841.89, A4_MARGIN = 24;

function browserLanguage() {
  const primary = (navigator.language || navigator.languages?.[0] || 'en').toLowerCase().split(/[-_]/)[0];
  return primary === 'zh' ? 'zh' : primary === 'ja' ? 'ja' : 'en';
}
function t(key, params = {}) {
  return (translations[language][key] || translations.en[key] || key).replace(/\{(\w+)\}/g, (_, name) => params[name] ?? '');
}
function renderInfo() {
  if (!pages.length) {
    info.textContent = t('empty');
  } else if (pages.length === 1) {
    const p = pages[0];
    info.textContent = (p.name || t('pasted')) + ' · ' + t('pixels', p);
  } else {
    info.textContent = t('pageCount', { count: pages.length });
  }
}
function renderStatus() {
  let text = t(statusState.key, { count: statusState.count, reason: statusState.reason ? t(statusState.reason) : '' });
  if (statusState.skipped) text = t('skippedUnsupported') + ' ' + text;
  if (statusState.kept) text += ' ' + t('kept');
  status.textContent = text;
  status.classList.toggle('error', statusState.error);
}
function message(key, options = {}) {
  statusState = { key, error:false, kept:false, skipped:false, count:0, reason:null, ...options };
  renderStatus();
}
function renderPages() {
  const loaded = pages.length > 0;
  zone.classList.toggle('loaded', loaded);
  if (loaded) {
    zone.removeAttribute('role');
    zone.removeAttribute('tabindex');
  } else {
    zone.setAttribute('role', 'button');
    zone.setAttribute('tabindex', '0');
  }
  pagesEl.classList.toggle('single', pages.length === 1);
  pagesEl.textContent = '';
  pages.forEach((page, index) => {
    const card = document.createElement('div');
    card.className = 'page';

    const wrap = document.createElement('div');
    wrap.className = 'thumb-wrap';
    const img = document.createElement('img');
    img.className = 'thumb';
    img.draggable = false;
    img.src = page.url;
    img.alt = t('pageBadge', { index: index + 1 });
    wrap.appendChild(img);

    const foot = document.createElement('div');
    foot.className = 'page-foot';
    const num = document.createElement('span');
    num.className = 'page-num';
    num.textContent = '#' + (index + 1);
    const meta = document.createElement('span');
    meta.className = 'page-meta';
    meta.textContent = page.width + '×' + page.height;
    meta.title = (page.name || t('pasted')) + ' · ' + t('pixels', page);

    const actions = document.createElement('div');
    actions.className = 'page-actions';
    if (pages.length > 1) {
      const leftBtn = document.createElement('button');
      leftBtn.type = 'button';
      leftBtn.className = 'page-btn';
      leftBtn.textContent = '‹';
      leftBtn.disabled = index === 0;
      leftBtn.setAttribute('aria-label', t('moveLeft', { index: index + 1 }));
      leftBtn.title = t('moveLeft', { index: index + 1 });
      leftBtn.addEventListener('click', event => { event.stopPropagation(); movePage(index, -1); });

      const rightBtn = document.createElement('button');
      rightBtn.type = 'button';
      rightBtn.className = 'page-btn';
      rightBtn.textContent = '›';
      rightBtn.disabled = index === pages.length - 1;
      rightBtn.setAttribute('aria-label', t('moveRight', { index: index + 1 }));
      rightBtn.title = t('moveRight', { index: index + 1 });
      rightBtn.addEventListener('click', event => { event.stopPropagation(); movePage(index, 1); });

      actions.append(leftBtn, rightBtn);
    }
    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'page-btn remove';
    removeBtn.textContent = '×';
    removeBtn.setAttribute('aria-label', t('removePage', { index: index + 1 }));
    removeBtn.title = t('removePage', { index: index + 1 });
    removeBtn.addEventListener('click', event => { event.stopPropagation(); removePage(page.id); });
    actions.appendChild(removeBtn);

    foot.append(num, meta, actions);
    card.append(wrap, foot);
    pagesEl.appendChild(card);
  });
}
function applyLanguage() {
  language = languageSelect.value === 'auto' ? browserLanguage() : languageSelect.value;
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
  document.title = t('title');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  renderPages();
  renderInfo();
  renderStatus();
}
function syncDefaultPageSize() {
  if (manualPageSize) return;
  pageSize = pages.length > 1 ? 'a4' : 'fit';
  pageSizeSelect.value = pageSize;
}
try {
  const stored = localStorage.getItem(storageKey);
  if (['auto', 'zh', 'ja', 'en'].includes(stored)) languageSelect.value = stored;
} catch {}
languageSelect.addEventListener('change', () => {
  try { localStorage.setItem(storageKey, languageSelect.value); } catch {}
  applyLanguage();
});
pageSizeSelect.addEventListener('change', () => {
  manualPageSize = true;
  pageSize = pageSizeSelect.value === 'a4' ? 'a4' : 'fit';
  if (pages.length) rebuildPdf();
});
applyLanguage();
if (/Mac|iPhone|iPad/.test(navigator.platform)) document.getElementById('pasteKey').textContent = '⌘';

function reset() {
  sessionGeneration++;
  pdfGeneration++;
  pendingReads = 0;
  manualPageSize = false;
  current = null;
  for (const page of pages) URL.revokeObjectURL(page.url);
  pages = [];
  syncDefaultPageSize();
  save.disabled = true;
  clear.disabled = true;
  input.value = '';
  renderPages();
  renderInfo();
  message('initial');
}
function isSupported(file) {
  return !!file && (['image/jpeg', 'image/png'].includes(file.type) || (!file.type && /\.(jpe?g|png)$/i.test(file.name)));
}
function pdfName(name) {
  const stem = (name || t('pasted')).replace(/\.[^.]+$/, '').replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').replace(/[. ]+$/, '') || t('fallback');
  return stem + '.pdf';
}
function clipboardName(date) {
  const pad = value => String(value).padStart(2, '0');
  return 'clipboard-' + date.getFullYear() + pad(date.getMonth() + 1) + pad(date.getDate()) + '-' + pad(date.getHours()) + pad(date.getMinutes()) + pad(date.getSeconds()) + '.pdf';
}
function removePage(id) {
  const index = pages.findIndex(page => page.id === id);
  if (index === -1) return;
  const [removed] = pages.splice(index, 1);
  URL.revokeObjectURL(removed.url);
  if (!pages.length) manualPageSize = false;
  syncDefaultPageSize();
  renderPages();
  renderInfo();
  rebuildPdf();
  if (!pages.length) zone.focus();
}
function movePage(index, delta) {
  const target = index + delta;
  if (target < 0 || target >= pages.length) return;
  const [moved] = pages.splice(index, 1);
  pages.splice(target, 0, moved);
  renderPages();
  rebuildPdf();
}
async function rebuildPdf({ skipped = false } = {}) {
  const token = ++pdfGeneration;
  current = null;
  save.disabled = true;
  clear.disabled = pages.length === 0;
  if (!pages.length) {
    renderInfo();
    message('initial');
    return;
  }
  const snapshot = pages.slice();
  message('generating', { skipped });
  await new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));
  if (token !== pdfGeneration) return;
  const canvas = document.createElement('canvas');
  let pdf = null;
  try {
    for (let i = 0; i < snapshot.length; i++) {
      const page = snapshot[i];
      const img = new Image();
      img.src = page.url;
      await img.decode();
      if (token !== pdfGeneration) return;
      canvas.width = page.width;
      canvas.height = page.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('noCanvas');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, page.width, page.height);
      ctx.drawImage(img, 0, 0);
      // Lossless PNG embedding avoids an additional JPEG compression pass.
      const landscape = page.width > page.height;
      const orientation = landscape ? 'landscape' : 'portrait';
      let pw, ph, drawX, drawY, drawW, drawH;
      if (pageSize === 'a4') {
        pw = landscape ? A4_LONG : A4_SHORT;
        ph = landscape ? A4_SHORT : A4_LONG;
        const fitScale = Math.min((pw - A4_MARGIN * 2) / page.width, (ph - A4_MARGIN * 2) / page.height);
        drawW = page.width * fitScale;
        drawH = page.height * fitScale;
        drawX = (pw - drawW) / 2;
        drawY = (ph - drawH) / 2;
      } else {
        const scale = Math.min(0.75, 14400 / Math.max(page.width, page.height));
        pw = page.width * scale;
        ph = page.height * scale;
        drawX = 0;
        drawY = 0;
        drawW = pw;
        drawH = ph;
      }
      if (i === 0) {
        pdf = new window.jspdf.jsPDF({ orientation, unit:'pt', format:[pw, ph], compress:true });
      } else {
        pdf.addPage([pw, ph], orientation);
      }
      pdf.addImage(canvas, 'PNG', drawX, drawY, drawW, drawH, undefined, 'FAST');
      canvas.width = 0;
      canvas.height = 0;
      if (i + 1 < snapshot.length) {
        await new Promise(resolve => setTimeout(resolve, 0));
        if (token !== pdfGeneration) return;
      }
    }
    const first = snapshot[0];
    const downloadName = first.source === 'clipboard' ? clipboardName(first.receivedAt) : pdfName(first.name);
    pdf.setProperties({ title: downloadName.replace(/\.pdf$/, ''), creator: 'Image to PDF' });
    const blob = pdf.output('blob');
    if (token !== pdfGeneration) return;
    current = { blob, downloadName };
    if (pendingReads === 0) {
      save.disabled = false;
      message(snapshot.length > 1 ? 'readyMulti' : 'ready', { count: snapshot.length, skipped });
    }
  } catch (error) {
    if (token === pdfGeneration) {
      const reason = error.message === 'noCanvas' ? 'noCanvas' : 'generic';
      message('failed', { error: true, reason, kept: snapshot.length > 0 });
    }
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}
async function processFiles(list, { source = 'file', receivedAt } = {}, countedRead = false) {
  const token = sessionGeneration;
  let accounted = countedRead;
  const finishRead = () => {
    if (accounted) {
      accounted = false;
      if (token === sessionGeneration) pendingReads = Math.max(0, pendingReads - 1);
    }
  };
  try {
    const supported = list.filter(isSupported);
    if (!supported.length) {
      finishRead();
      if (token === sessionGeneration) {
        message(list.length === 1 ? 'unsupported' : 'noImage', { error: true, kept: pages.length > 0 });
      }
      return;
    }
    const batchTime = receivedAt || new Date();
    let added = 0;
    let lastErrorReason = null;
    clear.disabled = false;
    message('reading');
    for (const file of supported) {
      if (token !== sessionGeneration) return;
      const url = URL.createObjectURL(file);
      let failureReason = 'invalid';
      let keepUrl = false;
      try {
        const img = new Image();
        img.src = url;
        await img.decode();
        if (token !== sessionGeneration) return;
        const width = img.naturalWidth, height = img.naturalHeight;
        if (!width || !height) throw new Error('emptySize');
        if (width * height > 50000000) throw new Error('tooLarge');
        pages.push({
          id: nextPageId++,
          file,
          url,
          name: file.name,
          width,
          height,
          source,
          receivedAt: batchTime
        });
        keepUrl = true;
        added++;
      } catch (error) {
        lastErrorReason = ['emptySize', 'tooLarge'].includes(error.message) ? error.message : failureReason;
      } finally {
        if (!keepUrl) URL.revokeObjectURL(url);
      }
    }
    if (token !== sessionGeneration) return;
    finishRead();
    const skipped = supported.length < list.length || !!lastErrorReason;
    if (added > 0) {
      syncDefaultPageSize();
      renderPages();
      renderInfo();
      pagesEl.scrollTop = pagesEl.scrollHeight;
      rebuildPdf({ skipped });
    } else {
      renderInfo();
      clear.disabled = pages.length === 0;
      save.disabled = !current || pendingReads > 0;
      message('failed', { error: true, reason: lastErrorReason || 'invalid', kept: pages.length > 0 });
    }
  } finally {
    finishRead();
  }
}
function acceptFiles(files, options = {}) {
  const list = Array.from(files || []);
  const hasSupported = list.some(isSupported);
  if (hasSupported) {
    pendingReads++;
    save.disabled = true;
    clear.disabled = false;
  }
  addQueue = addQueue.then(() => processFiles(list, options, hasSupported));
}

zone.addEventListener('click', event => {
  if (event.target.closest('.page')) return;
  input.click();
});
zone.addEventListener('keydown', event => {
  if (pages.length === 0 && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    input.click();
  }
});
input.addEventListener('change', () => {
  if (input.files.length) acceptFiles(input.files);
  input.value = '';
});
document.addEventListener('dragover', event => event.preventDefault());
document.addEventListener('drop', event => {
  event.preventDefault();
  dragDepth = 0;
  zone.classList.remove('drag');
  if (zone.contains(event.target) && event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files.length) {
    acceptFiles(event.dataTransfer.files);
  }
});
zone.addEventListener('dragenter', event => {
  event.preventDefault();
  if (!event.dataTransfer || !Array.from(event.dataTransfer.types || []).includes('Files')) return;
  dragDepth++;
  zone.classList.add('drag');
});
zone.addEventListener('dragleave', () => {
  dragDepth = Math.max(0, dragDepth - 1);
  if (!dragDepth) zone.classList.remove('drag');
});
document.addEventListener('paste', event => {
  const data = event.clipboardData;
  if (!data) return;
  const files = Array.from(data.files || []);
  if (!files.length) {
    for (const item of Array.from(data.items || [])) {
      if (item.kind === 'file' && isSupported({ type: item.type })) {
        const file = item.getAsFile();
        if (file) files.push(file);
      }
    }
  }
  event.preventDefault();
  if (files.some(isSupported)) {
    acceptFiles(files, { source: 'clipboard', receivedAt: new Date() });
  } else {
    message('noClipboard', { error: true, kept: pages.length > 0 });
  }
});
clear.addEventListener('click', () => {
  reset();
  zone.focus();
});
save.addEventListener('click', () => {
  if (!current) return;
  const url = URL.createObjectURL(current.blob), link = document.createElement('a');
  link.href = url;
  link.download = current.downloadName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  message('downloaded');
});
zone.focus({ preventScroll: true });
