// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="preface.html">前言</a></span></li><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><li class="part-title">第一部分: 准备篇</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-01/index.html"><strong aria-hidden="true">1.</strong> 第一章: 准备工作 - 必须先做的事</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-01/section-01.html"><strong aria-hidden="true">1.1.</strong> 1.1 为什么需要虚拟声卡</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-01/section-02.html"><strong aria-hidden="true">1.2.</strong> 1.2 Windows 系统配置</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-01/section-03.html"><strong aria-hidden="true">1.3.</strong> 1.3 macOS 系统配置</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-01/section-04.html"><strong aria-hidden="true">1.4.</strong> 1.4 测试虚拟声卡</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-01/section-05.html"><strong aria-hidden="true">1.5.</strong> 1.5 准备测试素材</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-02/index.html"><strong aria-hidden="true">2.</strong> 第二章: 新手选型指南</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-02/section-01.html"><strong aria-hidden="true">2.1.</strong> 2.1 如何选择适合自己的软件</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-02/section-02.html"><strong aria-hidden="true">2.2.</strong> 2.2 免费 vs 付费对比</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-02/section-03.html"><strong aria-hidden="true">2.3.</strong> 2.3 本地 vs 云端对比</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-02/section-04.html"><strong aria-hidden="true">2.4.</strong> 2.4 推荐的试用顺序</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-02/section-05.html"><strong aria-hidden="true">2.5.</strong> 2.5 专业选型评分表</a></span></li></ol><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><li class="part-title">第二部分: 软件篇</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-03/index.html"><strong aria-hidden="true">3.</strong> 第三章: 第一梯队 - 必装主力</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-03/section-01.html"><strong aria-hidden="true">3.1.</strong> 3.1 讯飞同传桌面客户端</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-03/section-02.html"><strong aria-hidden="true">3.2.</strong> 3.2 MacWhisper (Mac用户)</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-03/section-03.html"><strong aria-hidden="true">3.3.</strong> 3.3 Buzz (Windows/Linux)</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-03/section-04.html"><strong aria-hidden="true">3.4.</strong> 3.4 沉浸式翻译插件</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-04/index.html"><strong aria-hidden="true">4.</strong> 第四章: 第二梯队 - 中文备选</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-04/section-01.html"><strong aria-hidden="true">4.1.</strong> 4.1 同声传译王 PC 版</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-04/section-02.html"><strong aria-hidden="true">4.2.</strong> 4.2 钉钉 AI 听记</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-04/section-03.html"><strong aria-hidden="true">4.3.</strong> 4.3 百度 AI 同传</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-04/section-04.html"><strong aria-hidden="true">4.4.</strong> 4.4 网易见外工作台</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-05/index.html"><strong aria-hidden="true">5.</strong> 第五章: 第三梯队 - 国际方案</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-05/section-01.html"><strong aria-hidden="true">5.1.</strong> 5.1 Transync AI</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-05/section-02.html"><strong aria-hidden="true">5.2.</strong> 5.2 Palabra.ai</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-05/section-03.html"><strong aria-hidden="true">5.3.</strong> 5.3 Soniox</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-05/section-04.html"><strong aria-hidden="true">5.4.</strong> 5.4 JotMe</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-05/section-05.html"><strong aria-hidden="true">5.5.</strong> 5.5 Maestra Live</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-05/section-06.html"><strong aria-hidden="true">5.6.</strong> 5.6 Wordly</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-05/section-07.html"><strong aria-hidden="true">5.7.</strong> 5.7 DeepL Voice</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-06/index.html"><strong aria-hidden="true">6.</strong> 第六章: 第四梯队 - 系统自带</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-06/section-01.html"><strong aria-hidden="true">6.1.</strong> 6.1 Windows 11 Live Captions</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-06/section-02.html"><strong aria-hidden="true">6.2.</strong> 6.2 macOS Live Captions</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-06/section-03.html"><strong aria-hidden="true">6.3.</strong> 6.3 Google Translate</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-06/section-04.html"><strong aria-hidden="true">6.4.</strong> 6.4 Speechlogger</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-07/index.html"><strong aria-hidden="true">7.</strong> 第七章: 第五梯队 - 开发者向</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-07/section-01.html"><strong aria-hidden="true">7.1.</strong> 7.1 WhisperLive</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-07/section-02.html"><strong aria-hidden="true">7.2.</strong> 7.2 Whisper.cpp</a></span></li></ol><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><li class="part-title">第三部分: 硬件篇</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-11/index.html"><strong aria-hidden="true">8.</strong> 第十一章: 信号链思维 - 同传是一条链路</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-11/section-01.html"><strong aria-hidden="true">8.1.</strong> 11.1 理解整条信号链</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-11/section-02.html"><strong aria-hidden="true">8.2.</strong> 11.2 链路上最容易升级的环节</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-11/section-03.html"><strong aria-hidden="true">8.3.</strong> 11.3 译员 vs 普通用户的不同需求</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-11/section-04.html"><strong aria-hidden="true">8.4.</strong> 11.4 硬件投资优先级与决策框架</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-12/index.html"><strong aria-hidden="true">9.</strong> 第十二章: AI 翻译耳机</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-12/section-01.html"><strong aria-hidden="true">9.1.</strong> 12.1 翻译耳机的应用场景与局限</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-12/section-02.html"><strong aria-hidden="true">9.2.</strong> 12.2 时空壶 Timekettle 系列</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-12/section-03.html"><strong aria-hidden="true">9.3.</strong> 12.3 讯飞 iFLYBUDS 与翻译耳机</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-12/section-04.html"><strong aria-hidden="true">9.4.</strong> 12.4 其他翻译耳机(华为/声阔/AirPods)</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-12/section-05.html"><strong aria-hidden="true">9.5.</strong> 12.5 翻译耳机选型与试用流程</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-13/index.html"><strong aria-hidden="true">10.</strong> 第十三章: AI 录音笔与录音设备</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-13/section-01.html"><strong aria-hidden="true">10.1.</strong> 13.1 录音笔在同传中的角色</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-13/section-02.html"><strong aria-hidden="true">10.2.</strong> 13.2 PLAUD 系列(NotePin/Note/Note Pro)</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-13/section-03.html"><strong aria-hidden="true">10.3.</strong> 13.3 讯飞 SR702 / SR502 星火版</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-13/section-04.html"><strong aria-hidden="true">10.4.</strong> 13.4 其他录音设备(TicNote/双屏翻译机)</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-13/section-05.html"><strong aria-hidden="true">10.5.</strong> 13.5 录音设备试用流程</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-14/index.html"><strong aria-hidden="true">11.</strong> 第十四章: AI 智能眼镜</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-14/section-01.html"><strong aria-hidden="true">11.1.</strong> 14.1 AI 眼镜对译员的价值与局限</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-14/section-02.html"><strong aria-hidden="true">11.2.</strong> 14.2 Halliday Glasses</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-14/section-03.html"><strong aria-hidden="true">11.3.</strong> 14.3 Even Realities G1 / G2</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-14/section-04.html"><strong aria-hidden="true">11.4.</strong> 14.4 国产 AI 眼镜(Rokid/雷鸟/小米/亮亮/INMO)</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-14/section-05.html"><strong aria-hidden="true">11.5.</strong> 14.5 AR 大屏字幕(XREAL One Pro)</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-14/section-06.html"><strong aria-hidden="true">11.6.</strong> 14.6 智能眼镜选型与试用流程</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-15/index.html"><strong aria-hidden="true">12.</strong> 第十五章: 麦克风、监听耳机与音频接口</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-15/section-01.html"><strong aria-hidden="true">12.1.</strong> 15.1 麦克风种类与选型</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-15/section-02.html"><strong aria-hidden="true">12.2.</strong> 15.2 无线麦克风(DJI Mic 2 / RØDE)</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-15/section-03.html"><strong aria-hidden="true">12.3.</strong> 15.3 监听耳机(铁三角/森海塞尔/索尼)</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-15/section-04.html"><strong aria-hidden="true">12.4.</strong> 15.4 USB 声卡与音频接口</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-15/section-05.html"><strong aria-hidden="true">12.5.</strong> 15.5 第二屏与显示设备</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-16/index.html"><strong aria-hidden="true">13.</strong> 第十六章: 软硬一体方案</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-16/section-01.html"><strong aria-hidden="true">13.1.</strong> 16.1 三档预算软硬一体方案</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-16/section-02.html"><strong aria-hidden="true">13.2.</strong> 16.2 不同场景的硬件配置</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-16/section-03.html"><strong aria-hidden="true">13.3.</strong> 16.3 典型现场配置示例</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-16/section-04.html"><strong aria-hidden="true">13.4.</strong> 16.4 硬件采购优先级</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-16/section-05.html"><strong aria-hidden="true">13.5.</strong> 16.5 硬件采购避坑清单</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-16/section-06.html"><strong aria-hidden="true">13.6.</strong> 16.6 4 个周末渐进试用法</a></span></li></ol><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><li class="part-title">第四部分: 实战篇</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-08/index.html"><strong aria-hidden="true">14.</strong> 第八章: 实战案例与经验分享</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-08/section-01.html"><strong aria-hidden="true">14.1.</strong> 8.1 学术讲座同传实战</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-08/section-02.html"><strong aria-hidden="true">14.2.</strong> 8.2 商务会议翻译</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-08/section-03.html"><strong aria-hidden="true">14.3.</strong> 8.3 在线课程字幕</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-08/section-04.html"><strong aria-hidden="true">14.4.</strong> 8.4 重口音英语处理</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-08/section-05.html"><strong aria-hidden="true">14.5.</strong> 8.5 读者经验分享</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-09/index.html"><strong aria-hidden="true">15.</strong> 第九章: 故障排查与常见问题</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-09/section-01.html"><strong aria-hidden="true">15.1.</strong> 9.1 常见问题速查表</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-09/section-02.html"><strong aria-hidden="true">15.2.</strong> 9.2 软件无法识别声音</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-09/section-03.html"><strong aria-hidden="true">15.3.</strong> 9.3 延迟过高问题</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-09/section-04.html"><strong aria-hidden="true">15.4.</strong> 9.4 翻译质量不佳</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-09/section-05.html"><strong aria-hidden="true">15.5.</strong> 9.5 模型下载失败</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-09/section-06.html"><strong aria-hidden="true">15.6.</strong> 9.6 登录与网络问题</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="chapter-10/index.html"><strong aria-hidden="true">16.</strong> 第十章: 进阶技巧</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-10/section-01.html"><strong aria-hidden="true">16.1.</strong> 10.1 术语表的建立与使用</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-10/section-02.html"><strong aria-hidden="true">16.2.</strong> 10.2 双屏/多屏布置</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-10/section-03.html"><strong aria-hidden="true">16.3.</strong> 10.3 主备双跑策略</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-10/section-04.html"><strong aria-hidden="true">16.4.</strong> 10.4 字幕窗口优化</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="chapter-10/section-05.html"><strong aria-hidden="true">16.5.</strong> 10.5 正式上场前的彩排清单</a></span></li></ol><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><li class="part-title">附录</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix/links.html"><strong aria-hidden="true">17.</strong> 附录 A: 官方下载链接清单</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix/virtual-audio.html"><strong aria-hidden="true">18.</strong> 附录 B: 虚拟声卡详细配置</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix/glossary-template.html"><strong aria-hidden="true">19.</strong> 附录 C: 术语表模板</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix/recommended-setups.html"><strong aria-hidden="true">20.</strong> 附录 D: 推荐配置组合</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix/contact.html"><strong aria-hidden="true">21.</strong> 附录 E: 联系作者与社区</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix/original-research.html"><strong aria-hidden="true">22.</strong> 附录 F: 原始素材与完整调研报告(软件篇)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix/original-research-hardware.html"><strong aria-hidden="true">23.</strong> 附录 G: 原始素材与完整调研报告(硬件篇)</a></span></li><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="changelog.html">更新日志</a></span></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split('#')[0].split('?')[0];
        if (current_page.endsWith('/')) {
            current_page += 'index.html';
        }
        const links = Array.prototype.slice.call(this.querySelectorAll('a'));
        const l = links.length;
        for (let i = 0; i < l; ++i) {
            const link = links[i];
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#') && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The 'index' page is supposed to alias the first chapter in the book.
            if (link.href === current_page
                || i === 0
                && path_to_root === ''
                && current_page.endsWith('/index.html')) {
                link.classList.add('active');
                let parent = link.parentElement;
                while (parent) {
                    if (parent.tagName === 'LI' && parent.classList.contains('chapter-item')) {
                        parent.classList.add('expanded');
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', e => {
            if (e.target.tagName === 'A') {
                const clientRect = e.target.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                sessionStorage.setItem('sidebar-scroll-offset', clientRect.top - sidebarRect.top);
            }
        }, { passive: true });
        const sidebarScrollOffset = sessionStorage.getItem('sidebar-scroll-offset');
        sessionStorage.removeItem('sidebar-scroll-offset');
        if (sidebarScrollOffset !== null) {
            // preserve sidebar scroll position when navigating via links within sidebar
            const activeSection = this.querySelector('.active');
            if (activeSection) {
                const clientRect = activeSection.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                const currentOffset = clientRect.top - sidebarRect.top;
                this.scrollTop += currentOffset - parseFloat(sidebarScrollOffset);
            }
        } else {
            // scroll sidebar to current active section when navigating via
            // 'next/previous chapter' buttons
            const activeSection = document.querySelector('#mdbook-sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        const sidebarAnchorToggles = document.querySelectorAll('.chapter-fold-toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(el => {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define('mdbook-sidebar-scrollbox', MDBookSidebarScrollbox);


// ---------------------------------------------------------------------------
// Support for dynamically adding headers to the sidebar.

(function() {
    // This is used to detect which direction the page has scrolled since the
    // last scroll event.
    let lastKnownScrollPosition = 0;
    // This is the threshold in px from the top of the screen where it will
    // consider a header the "current" header when scrolling down.
    const defaultDownThreshold = 150;
    // Same as defaultDownThreshold, except when scrolling up.
    const defaultUpThreshold = 300;
    // The threshold is a virtual horizontal line on the screen where it
    // considers the "current" header to be above the line. The threshold is
    // modified dynamically to handle headers that are near the bottom of the
    // screen, and to slightly offset the behavior when scrolling up vs down.
    let threshold = defaultDownThreshold;
    // This is used to disable updates while scrolling. This is needed when
    // clicking the header in the sidebar, which triggers a scroll event. It
    // is somewhat finicky to detect when the scroll has finished, so this
    // uses a relatively dumb system of disabling scroll updates for a short
    // time after the click.
    let disableScroll = false;
    // Array of header elements on the page.
    let headers;
    // Array of li elements that are initially collapsed headers in the sidebar.
    // I'm not sure why eslint seems to have a false positive here.
    // eslint-disable-next-line prefer-const
    let headerToggles = [];
    // This is a debugging tool for the threshold which you can enable in the console.
    let thresholdDebug = false;

    // Updates the threshold based on the scroll position.
    function updateThreshold() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // The number of pixels below the viewport, at most documentHeight.
        // This is used to push the threshold down to the bottom of the page
        // as the user scrolls towards the bottom.
        const pixelsBelow = Math.max(0, documentHeight - (scrollTop + windowHeight));
        // The number of pixels above the viewport, at least defaultDownThreshold.
        // Similar to pixelsBelow, this is used to push the threshold back towards
        // the top when reaching the top of the page.
        const pixelsAbove = Math.max(0, defaultDownThreshold - scrollTop);
        // How much the threshold should be offset once it gets close to the
        // bottom of the page.
        const bottomAdd = Math.max(0, windowHeight - pixelsBelow - defaultDownThreshold);
        let adjustedBottomAdd = bottomAdd;

        // Adjusts bottomAdd for a small document. The calculation above
        // assumes the document is at least twice the windowheight in size. If
        // it is less than that, then bottomAdd needs to be shrunk
        // proportional to the difference in size.
        if (documentHeight < windowHeight * 2) {
            const maxPixelsBelow = documentHeight - windowHeight;
            const t = 1 - pixelsBelow / Math.max(1, maxPixelsBelow);
            const clamp = Math.max(0, Math.min(1, t));
            adjustedBottomAdd *= clamp;
        }

        let scrollingDown = true;
        if (scrollTop < lastKnownScrollPosition) {
            scrollingDown = false;
        }

        if (scrollingDown) {
            // When scrolling down, move the threshold up towards the default
            // downwards threshold position. If near the bottom of the page,
            // adjustedBottomAdd will offset the threshold towards the bottom
            // of the page.
            const amountScrolledDown = scrollTop - lastKnownScrollPosition;
            const adjustedDefault = defaultDownThreshold + adjustedBottomAdd;
            threshold = Math.max(adjustedDefault, threshold - amountScrolledDown);
        } else {
            // When scrolling up, move the threshold down towards the default
            // upwards threshold position. If near the bottom of the page,
            // quickly transition the threshold back up where it normally
            // belongs.
            const amountScrolledUp = lastKnownScrollPosition - scrollTop;
            const adjustedDefault = defaultUpThreshold - pixelsAbove
                + Math.max(0, adjustedBottomAdd - defaultDownThreshold);
            threshold = Math.min(adjustedDefault, threshold + amountScrolledUp);
        }

        if (documentHeight <= windowHeight) {
            threshold = 0;
        }

        if (thresholdDebug) {
            const id = 'mdbook-threshold-debug-data';
            let data = document.getElementById(id);
            if (data === null) {
                data = document.createElement('div');
                data.id = id;
                data.style.cssText = `
                    position: fixed;
                    top: 50px;
                    right: 10px;
                    background-color: 0xeeeeee;
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(data);
            }
            data.innerHTML = `
                <table>
                  <tr><td>documentHeight</td><td>${documentHeight.toFixed(1)}</td></tr>
                  <tr><td>windowHeight</td><td>${windowHeight.toFixed(1)}</td></tr>
                  <tr><td>scrollTop</td><td>${scrollTop.toFixed(1)}</td></tr>
                  <tr><td>pixelsAbove</td><td>${pixelsAbove.toFixed(1)}</td></tr>
                  <tr><td>pixelsBelow</td><td>${pixelsBelow.toFixed(1)}</td></tr>
                  <tr><td>bottomAdd</td><td>${bottomAdd.toFixed(1)}</td></tr>
                  <tr><td>adjustedBottomAdd</td><td>${adjustedBottomAdd.toFixed(1)}</td></tr>
                  <tr><td>scrollingDown</td><td>${scrollingDown}</td></tr>
                  <tr><td>threshold</td><td>${threshold.toFixed(1)}</td></tr>
                </table>
            `;
            drawDebugLine();
        }

        lastKnownScrollPosition = scrollTop;
    }

    function drawDebugLine() {
        if (!document.body) {
            return;
        }
        const id = 'mdbook-threshold-debug-line';
        const existingLine = document.getElementById(id);
        if (existingLine) {
            existingLine.remove();
        }
        const line = document.createElement('div');
        line.id = id;
        line.style.cssText = `
            position: fixed;
            top: ${threshold}px;
            left: 0;
            width: 100vw;
            height: 2px;
            background-color: red;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(line);
    }

    function mdbookEnableThresholdDebug() {
        thresholdDebug = true;
        updateThreshold();
        drawDebugLine();
    }

    window.mdbookEnableThresholdDebug = mdbookEnableThresholdDebug;

    // Updates which headers in the sidebar should be expanded. If the current
    // header is inside a collapsed group, then it, and all its parents should
    // be expanded.
    function updateHeaderExpanded(currentA) {
        // Add expanded to all header-item li ancestors.
        let current = currentA.parentElement;
        while (current) {
            if (current.tagName === 'LI' && current.classList.contains('header-item')) {
                current.classList.add('expanded');
            }
            current = current.parentElement;
        }
    }

    // Updates which header is marked as the "current" header in the sidebar.
    // This is done with a virtual Y threshold, where headers at or below
    // that line will be considered the current one.
    function updateCurrentHeader() {
        if (!headers || !headers.length) {
            return;
        }

        // Reset the classes, which will be rebuilt below.
        const els = document.getElementsByClassName('current-header');
        for (const el of els) {
            el.classList.remove('current-header');
        }
        for (const toggle of headerToggles) {
            toggle.classList.remove('expanded');
        }

        // Find the last header that is above the threshold.
        let lastHeader = null;
        for (const header of headers) {
            const rect = header.getBoundingClientRect();
            if (rect.top <= threshold) {
                lastHeader = header;
            } else {
                break;
            }
        }
        if (lastHeader === null) {
            lastHeader = headers[0];
            const rect = lastHeader.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top >= windowHeight) {
                return;
            }
        }

        // Get the anchor in the summary.
        const href = '#' + lastHeader.id;
        const a = [...document.querySelectorAll('.header-in-summary')]
            .find(element => element.getAttribute('href') === href);
        if (!a) {
            return;
        }

        a.classList.add('current-header');

        updateHeaderExpanded(a);
    }

    // Updates which header is "current" based on the threshold line.
    function reloadCurrentHeader() {
        if (disableScroll) {
            return;
        }
        updateThreshold();
        updateCurrentHeader();
    }


    // When clicking on a header in the sidebar, this adjusts the threshold so
    // that it is located next to the header. This is so that header becomes
    // "current".
    function headerThresholdClick(event) {
        // See disableScroll description why this is done.
        disableScroll = true;
        setTimeout(() => {
            disableScroll = false;
        }, 100);
        // requestAnimationFrame is used to delay the update of the "current"
        // header until after the scroll is done, and the header is in the new
        // position.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                // Closest is needed because if it has child elements like <code>.
                const a = event.target.closest('a');
                const href = a.getAttribute('href');
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    threshold = targetElement.getBoundingClientRect().bottom;
                    updateCurrentHeader();
                }
            });
        });
    }

    // Takes the nodes from the given head and copies them over to the
    // destination, along with some filtering.
    function filterHeader(source, dest) {
        const clone = source.cloneNode(true);
        clone.querySelectorAll('mark').forEach(mark => {
            mark.replaceWith(...mark.childNodes);
        });
        dest.append(...clone.childNodes);
    }

    // Scans page for headers and adds them to the sidebar.
    document.addEventListener('DOMContentLoaded', function() {
        const activeSection = document.querySelector('#mdbook-sidebar .active');
        if (activeSection === null) {
            return;
        }

        const main = document.getElementsByTagName('main')[0];
        headers = Array.from(main.querySelectorAll('h2, h3, h4, h5, h6'))
            .filter(h => h.id !== '' && h.children.length && h.children[0].tagName === 'A');

        if (headers.length === 0) {
            return;
        }

        // Build a tree of headers in the sidebar.

        const stack = [];

        const firstLevel = parseInt(headers[0].tagName.charAt(1));
        for (let i = 1; i < firstLevel; i++) {
            const ol = document.createElement('ol');
            ol.classList.add('section');
            if (stack.length > 0) {
                stack[stack.length - 1].ol.appendChild(ol);
            }
            stack.push({level: i + 1, ol: ol});
        }

        // The level where it will start folding deeply nested headers.
        const foldLevel = 3;

        for (let i = 0; i < headers.length; i++) {
            const header = headers[i];
            const level = parseInt(header.tagName.charAt(1));

            const currentLevel = stack[stack.length - 1].level;
            if (level > currentLevel) {
                // Begin nesting to this level.
                for (let nextLevel = currentLevel + 1; nextLevel <= level; nextLevel++) {
                    const ol = document.createElement('ol');
                    ol.classList.add('section');
                    const last = stack[stack.length - 1];
                    const lastChild = last.ol.lastChild;
                    // Handle the case where jumping more than one nesting
                    // level, which doesn't have a list item to place this new
                    // list inside of.
                    if (lastChild) {
                        lastChild.appendChild(ol);
                    } else {
                        last.ol.appendChild(ol);
                    }
                    stack.push({level: nextLevel, ol: ol});
                }
            } else if (level < currentLevel) {
                while (stack.length > 1 && stack[stack.length - 1].level > level) {
                    stack.pop();
                }
            }

            const li = document.createElement('li');
            li.classList.add('header-item');
            li.classList.add('expanded');
            if (level < foldLevel) {
                li.classList.add('expanded');
            }
            const span = document.createElement('span');
            span.classList.add('chapter-link-wrapper');
            const a = document.createElement('a');
            span.appendChild(a);
            a.href = '#' + header.id;
            a.classList.add('header-in-summary');
            filterHeader(header.children[0], a);
            a.addEventListener('click', headerThresholdClick);
            const nextHeader = headers[i + 1];
            if (nextHeader !== undefined) {
                const nextLevel = parseInt(nextHeader.tagName.charAt(1));
                if (nextLevel > level && level >= foldLevel) {
                    const toggle = document.createElement('a');
                    toggle.classList.add('chapter-fold-toggle');
                    toggle.classList.add('header-toggle');
                    toggle.addEventListener('click', () => {
                        li.classList.toggle('expanded');
                    });
                    const toggleDiv = document.createElement('div');
                    toggleDiv.textContent = '❱';
                    toggle.appendChild(toggleDiv);
                    span.appendChild(toggle);
                    headerToggles.push(li);
                }
            }
            li.appendChild(span);

            const currentParent = stack[stack.length - 1];
            currentParent.ol.appendChild(li);
        }

        const onThisPage = document.createElement('div');
        onThisPage.classList.add('on-this-page');
        onThisPage.append(stack[0].ol);
        const activeItemSpan = activeSection.parentElement;
        activeItemSpan.after(onThisPage);
    });

    document.addEventListener('DOMContentLoaded', reloadCurrentHeader);
    document.addEventListener('scroll', reloadCurrentHeader, { passive: true });
})();

