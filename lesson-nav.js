/**
 * 市政讲义 · 课程间跳转导航
 * 自动识别当前页面，注入底部导航栏（目录 / 上一课 / 下一课）
 */
(function () {
    const LESSONS = [
        { file: '01 【讲义】道路工程第一节：道路结构特征（一）.html', num: 1, section: '第一节', title: '道路结构特征（一）', short: '结构特征(一)' },
        { file: '02 【讲义】道路工程第一节：道路结构特征（二）.html', num: 2, section: '第一节', title: '道路结构特征（二）', short: '结构特征(二)' },
        { file: '03 【讲义】道路工程第二节：路基施工（一）.html',     num: 3, section: '第二节', title: '路基施工（一）',     short: '路基施工(一)' },
        { file: '04 【讲义】道路工程第二节：路基施工（二）.html',     num: 4, section: '第二节', title: '路基施工（二）',     short: '路基施工(二)' },
        { file: '05 【讲义】道路工程第三节：基层施工（一）.html',     num: 5, section: '第三节', title: '基层施工（一）',     short: '基层施工(一)' },
        { file: '06 【讲义】道路工程第三节：基层施工（二）.html',     num: 6, section: '第三节', title: '基层施工（二）',     short: '基层施工(二)' },
        { file: '07 【讲义】道路工程第四节：面层施工（一）.html',     num: 7, section: '第四节', title: '面层施工（一）',     short: '面层施工(一)' },
        { file: '08 【讲义】道路工程第四节：面层施工（二）.html',     num: 8, section: '第四节', title: '面层施工（二）',     short: '面层施工(二)' },
    ];

    const currentFile = decodeURIComponent(window.location.pathname.split('/').pop() || '');
    const idx = LESSONS.findIndex(l => l.file === currentFile);
    if (idx === -1) return;

    const prev = idx > 0 ? LESSONS[idx - 1] : null;
    const next = idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;
    const cur = LESSONS[idx];

    const style = document.createElement('style');
    style.textContent = `
        #lesson-nav-bar {
            position: fixed; bottom: 0; left: 0; right: 0; z-index: 100;
            background: rgba(255,255,255,0.95); backdrop-filter: blur(12px);
            border-top: 1px solid rgba(102,126,234,0.2);
            box-shadow: 0 -4px 24px rgba(0,0,0,0.08);
            font-family: 'Noto Sans SC', sans-serif;
        }
        #lesson-nav-bar .nav-inner {
            max-width: 80rem; margin: 0 auto;
            padding: 0.625rem 1rem;
            display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;
        }
        #lesson-nav-bar a {
            display: inline-flex; align-items: center; gap: 0.375rem;
            padding: 0.5rem 0.875rem; border-radius: 0.5rem;
            font-size: 0.8125rem; font-weight: 500; text-decoration: none;
            transition: all 0.2s; white-space: nowrap;
        }
        #lesson-nav-bar a.nav-index {
            color: #4f46e5; background: #eef2ff;
        }
        #lesson-nav-bar a.nav-index:hover { background: #e0e7ff; }
        #lesson-nav-bar a.nav-prev, #lesson-nav-bar a.nav-next {
            color: #374151; background: #f9fafb; border: 1px solid #e5e7eb;
        }
        #lesson-nav-bar a.nav-prev:hover, #lesson-nav-bar a.nav-next:hover {
            background: #f3f4f6; border-color: #667eea; color: #4f46e5;
        }
        #lesson-nav-bar a.nav-disabled {
            color: #d1d5db; background: #f9fafb; border: 1px solid #f3f4f6;
            pointer-events: none; cursor: default;
        }
        #lesson-nav-bar .nav-center {
            text-align: center; flex: 1; min-width: 0;
        }
        #lesson-nav-bar .nav-center .nav-label {
            font-size: 0.6875rem; color: #9ca3af;
        }
        #lesson-nav-bar .nav-center .nav-title {
            font-size: 0.8125rem; font-weight: 600; color: #374151;
            overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        }
        body.has-lesson-nav { padding-bottom: 4rem !important; }
        @media (max-width: 640px) {
            #lesson-nav-bar .nav-hide-sm { display: none; }
            #lesson-nav-bar a { padding: 0.5rem 0.625rem; font-size: 0.75rem; }
        }
    `;
    document.head.appendChild(style);
    document.body.classList.add('has-lesson-nav');

    const bar = document.createElement('nav');
    bar.id = 'lesson-nav-bar';
    bar.setAttribute('aria-label', '课程导航');
    bar.innerHTML = `
        <div class="nav-inner">
            <div class="flex items-center gap-2">
                <a href="index.html" class="nav-index" title="返回总目录">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                    <span class="nav-hide-sm">目录</span>
                </a>
                ${prev
                    ? `<a href="${prev.file}" class="nav-prev" title="第${prev.num}课 ${prev.title}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
                        <span class="nav-hide-sm">第${prev.num}课</span>
                       </a>`
                    : `<span class="nav-prev nav-disabled" style="display:inline-flex;align-items:center;padding:0.5rem 0.875rem;border-radius:0.5rem;font-size:0.8125rem;">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
                        <span class="nav-hide-sm">已是首课</span>
                       </span>`
                }
            </div>
            <div class="nav-center">
                <div class="nav-label">第 ${cur.num} 课 / 共 ${LESSONS.length} 课 · ${cur.section}</div>
                <div class="nav-title">${cur.title}</div>
            </div>
            <div class="flex items-center gap-2">
                ${next
                    ? `<a href="${next.file}" class="nav-next" title="第${next.num}课 ${next.title}">
                        <span class="nav-hide-sm">第${next.num}课</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
                       </a>`
                    : `<span class="nav-next nav-disabled" style="display:inline-flex;align-items:center;padding:0.5rem 0.875rem;border-radius:0.5rem;font-size:0.8125rem;">
                        <span class="nav-hide-sm">已是末课</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
                       </span>`
                }
            </div>
        </div>
    `;
    document.body.appendChild(bar);

    // 顶部导航增加「目录」链接
    const topNav = document.querySelector('nav.sticky-nav .flex.justify-between');
    if (topNav) {
        const badge = topNav.querySelector('.flex.items-center.space-x-2:last-child');
        if (badge) {
            const link = document.createElement('a');
            link.href = 'index.html';
            link.className = 'text-xs text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1 mr-1 hidden sm:flex';
            link.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>目录';
            badge.insertBefore(link, badge.firstChild);
        }
    }
})();
