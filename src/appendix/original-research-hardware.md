# 附录 G: 原始素材与完整调研报告(硬件篇)

本附录收录本书**硬件篇**(第 11-16 章)撰写过程中收集的原始素材和调研报告,作为研究参考。这些材料是硬件篇内容的**直接来源**,完整保留以便读者:

- 了解本书硬件篇内容的原始依据
- 进行二次研究和对比
- 追溯引用来源

> 软件篇的原始素材见[附录 F](./original-research.md)。

## 收录的原始素材

### 素材清单

| 编号 | 标题 | 类型 | 来源 |
|------|------|------|------|
| G.1 | 同传辅助·软硬一体版选型与试用指南 | 完整指南 | 实战手册 |
| G.2 | 软硬一体方案,选型,观点1 | 选型调研 | 硬件研究 |
| G.3 | 软硬一体方案,选型,观点2 | 选型调研 | 硬件研究 |
| G.4 | 软硬一体方案,试用攻略 | 试用攻略 | 实战经验 |

---

## G.1 同传辅助·软硬一体版选型与试用指南

> 收录自 `raw/同传辅助_软硬一体_选型与试用指南.md`


> 上一份指南只覆盖了软件，但同传现场的体验是**"麦克风→声卡→软件→显示/听音"**整条链路决定的，链路上任何一环弱了，软件再强也救不回来。
> 这一份从零开始拆解硬件，并给出三档软硬一体方案 + 每件设备的保姆级试用步骤。

---

## 第一部分：理解整条信号链

任何同传辅助场景都遵循同一条链路：

```
讲者声音 → ① 收音端 → ② 进入电脑/手机的接口 → ③ 翻译软件 → ④ 显示/听音端 → 你
```

四个环节各自的硬件备选：

| 环节 | 你需要的硬件类型 | 常见选择 |
|------|------------------|----------|
| ① 收音端 | 麦克风 / 录音笔 / 翻译耳机的拾音侧 | 领夹麦、桌面麦、定向枪麦、AI 录音笔、翻译耳机 |
| ② 接口 | 声卡 / 蓝牙 / USB | USB 麦克风（自带声卡）、独立 USB 声卡、蓝牙 5.x |
| ③ 软件 | 翻译软件 | 上一份指南里讨论过的 20 款 |
| ④ 显示/听音 | 屏幕 / 翻译耳机的播音侧 / AI 眼镜 | 笔记本副屏、平板、监听耳机、AI 眼镜（HUD） |

**关键认知**：很多新手把所有钱花在软件订阅上，但其实**链路最弱的环节往往是收音端和显示端**。一个 50 块的领夹麦能让讯飞同传准确率从 70% 提升到 90%；一副 4000 块的 AI 眼镜能让你不再低头看字幕、长时间工作不疲劳。

---

## 第二部分：硬件四大类全景

### 类别 A：AI 同传翻译耳机（一体化方案）

**特点**：自带麦克风、自带翻译引擎（手机 App 协同）、自带听音、双向同传。**最适合面对面、小场地、移动场景**。

| 型号 | 价格区间 | 关键卖点 | 适合场景 |
|------|----------|----------|----------|
| **时空壶 Timekettle W4 Pro** | ¥2699 | "42 种语言，95 种口音，深度应用 DeepSeek 等大模型；三麦克风阵列降噪，单次续航 6 小时"；"翻译速度远超谷歌翻译等 App，台上刚说完耳机里就有结果" | 跨国会议、外贸谈判、在线会议、现场展会 |
| **时空壶 Timekettle W4（骨声纹）** | ¥1700 左右 | "配备骨声纹麦克风阵列+矢量算法…43 种语言 95 种口音，13 组离线语言对，0.2 秒翻译响应" | 嘈杂线下场景（讲座厅、展会、酒店大堂） |
| **科大讯飞 iFLYBUDS Pro 3 / Pro 2** | ¥1184–1700 | "viaim 大模型，32 种语言同声传译…会后自动整理会议纪要"；中文场景准确率高 | 中英为主的会议译员、对术语有要求 |
| **科大讯飞 AI 翻译耳机（新品）** | ¥1500–2000 | "60 种语言两两同传互译，24 种口音…骨导麦+双气导麦，5–8 米拾音" | 嘈杂环境、远距离拾音（讲台 5–8 米外） |
| **华为 FreeBuds Pro 4** | ¥1499 起 | 入耳式 ANC，音质好，HarmonyOS 翻译生态 | 华为手机用户、个人会议 |
| **声阔 SoundCore 飞跃线 Air** | ¥800–1200 | "全新一代依托于 LLM 大模型的 AI 翻译引擎…精准拾音、快速传译，且翻译声音自然并贴合语境" | 入门、运动 + 翻译双用 |
| **AirPods Pro 3 + iPhone** | ¥1899 起（耳机） | "首次搭载 AI 实时语音翻译功能…必须搭配已启用 Apple Intelligence 的 iPhone" | 已经在 Apple 生态、不想多备硬件 |

**重要提醒**：翻译耳机的"延迟"和"准确率"高度依赖**手机+网络**。它本身只是采音+播报终端，云端翻译是大头。所以同样一副 W4 Pro，在 5G 信号好的会议室和在地下展会里效果可能差一倍。

### 类别 B：AI 录音笔（带翻译屏幕的小硬件）

**特点**：3.5–5 寸屏幕显示双语字幕、远距离拾音、可独立使用不依赖电脑、保密性好。**最适合讲座现场远距离听讲台 + 字幕辅助**。

| 型号 | 价格 | 关键卖点 |
|------|------|----------|
| **科大讯飞 SR702 星火版** | ¥2599 | "3.5 英寸高清触摸屏…2 颗定向麦克风+6 颗内置阵列全向麦克风…官方宣称的 15 米远距离录音"，10 国语言同传 |
| **科大讯飞 SR502 星火版** | ¥1799 左右 | SR702 的简化版，离线转写、性价比高 |
| **出门问问 TicNote** | ¥899–1599 | "录音转文字 录音卡智能降噪…自带的 AI 大模型可以按照自己的想法进行会议纪要总结" |
| **科大讯飞双屏翻译机 1.0 / 2.0** | ¥3000–4000 | "主屏+客屏双屏设计，翻译效果双向显示，能够做到同传级别的实时翻译效果"；"独创了强降噪模式，1 米以内穹顶式隔音" |

**录音笔 vs 翻译耳机的差异**：
- 录音笔有屏幕，可以看到原文+译文双语对照，**适合译员核对术语**
- 录音笔拾音距离远（10–15m），适合现场讲台远距离收音
- 翻译耳机是"戴着听"，没有屏幕，更适合面对面对话

### 类别 C：AI 眼镜（HUD 视野字幕，未来感方案）

**特点**：把字幕投射到眼镜镜片上，**不用低头**，眼睛永远朝向讲者。**革命性体验**，但目前都还在早期阶段，建议先了解再观望。

| 型号 | 价格 | 显示方式 | 翻译能力 | 重量 |
|------|------|----------|----------|------|
| **Halliday Glasses** | $499（约¥3600） | "DigiWindow technology…near-eye display module that projects right into your natural field of vision" | "real-time translations in over 40 different languages"；"a little too slow to be useful for anything other than a very basic conversation" | "35g – around 15g lighter than Meta's smart glasses…shipping in March 2025 with a starting price of $489" |
| **Even Realities G1 / G2** | $599+（约¥4270） | 双绿光波导，44g 超轻 | ChatGPT 内置，13 国语言翻译 | 44g（接近普通眼镜） |
| **Rokid Glasses** | ¥2499 | 49g，单绿色光波导 | 多模态 AI 大模型，实时翻译导航 | 49g |
| **雷鸟 RayNeo X3 Pro** | ¥8999 起 | 双目全彩 Micro LED | "combining Google Gemini AI for real-time translation and instant information access with a 6,000-nit display that stays readable in bright conditions" | 略重 |
| **小米 AI 眼镜** | ¥1999 起 | 单色绿光波导 | 超级小爱，骁龙 AR1 | 约 50g |
| **亮亮视野 Leion Hey2** | 约 ¥3000–5000 | 翻译专用 AR | "100 余种语言的实时互译，达到专业级同声传译水准…单机持续续航最高可达 8 小时" | 49g |
| **INMO GO3** | 约 ¥3000 | 双目单绿光波导 | "拍照翻译、离线翻译、同传翻译多种翻译功能…支持第三方翻译引擎，用户可自主配置豆包、Deepseek 等 AI 大模型" | 较轻 |

**对译员的实用价值评估**：
- ✅ **价值高**：长时间不需要低头看屏幕、显得更专业、在站立讲台旁也能用
- ❌ **当前局限**：显示区窄（很多评测都说"找不到那个甜蜜点"）；翻译延迟普遍 2–4 秒，比电脑端慢；电池一般 8 小时不撑全天；单色绿光看 30 分钟以上眼疲劳明显
- 🟡 **2026 年现状**：还在"早期适用者"阶段，**不建议替代电脑+耳机做主力**，可以作为"第二屏"应急或体验产品

### 类别 D：电脑外设（最便宜但效果最显著的升级）

**这一类被严重低估，却是性价比之王**。

#### D1. 麦克风/拾音设备

| 型号 | 价格 | 用途 |
|------|------|------|
| **领夹麦 BOYA BY-M1** | ¥80–150 | 现场讲座最佳收音方式，别在讲者衣领上（如果方便） |
| **罗德 Rode VideoMic Go II** | ¥1000 左右 | 桌面/支架定向麦，朝向讲台收音 |
| **舒尔 Shure MV7+** | ¥1899 | USB 桌面麦，监控直播质量 |
| **Blue Yeti / Yeti X** | ¥800–1500 | USB 大振膜麦，多模式可切心形指向 |

**译员现场最常用的方案**：用 3.5mm 转 USB 线把会议方音控台的"输出回路"直接送进电脑——比任何麦克风都准。这需要会议方配合给你接一根线。

#### D2. 虚拟声卡 / 音频路由（同传必备工具）

| 工具 | 平台 | 价格 |
|------|------|------|
| **VB-CABLE** | Windows | 免费（捐赠制） |
| **VoiceMeeter Banana** | Windows | 免费，可做多路混音、监听、虚拟声卡 |
| **BlackHole 2ch** | Mac | 免费开源 |
| **Loopback** | Mac | $109，付费但极易用 |

**没有这层路由，你的翻译软件就听不到电脑里播放的声音**。

#### D3. 监听耳机（译员必备）

| 型号 | 价格 | 特点 |
|------|------|------|
| **铁三角 ATH-M20x** | ¥600 | 入门级专业监听，封闭式 |
| **铁三角 ATH-M40x** | ¥1100 | 译员经典款 |
| **森海塞尔 HD 25** | ¥2200 | BBC、CNN 直播间标配，单耳监听极佳 |
| **索尼 MDR-7506** | ¥1100 | 摄影摄像棚通用 |

**为什么不能用普通蓝牙耳机**：蓝牙耳机延迟大（一般 100–200ms），**译员的耳朵需要"零延迟"听原声**。监听耳机用 3.5mm 有线连接才靠谱。

#### D4. 第二屏 / 提词器

| 选择 | 价格 | 说明 |
|------|------|------|
| 平板（iPad / 安卓） | ¥1500+ | 用 Sidecar / Spacedesk 当副屏，放字幕 |
| 7–10 寸便携显示器 | ¥500–1500 | 便携性高，HDMI 一插即用 |
| **AR 眼镜串流模式**（XREAL One Pro 等）| ¥3200+ | "3DoF·57°FOV·X1芯片·3ms 超低延迟"，把电脑桌面投到眼前 |

---

## 第三部分：三档软硬一体方案

下面三档是按**预算**分的，每档都是"开箱即可上场"的完整组合。

### 方案档 1：轻装上阵（预算 ¥500 以内，仅升级软件链路）

**适用**：偶尔做一次同传辅助、纯软件方案就基本够、不想买硬件。

| 项 | 选择 | 说明 |
|---|---|---|
| 收音 | 用电脑/手机系统输入 | 0 元 |
| 路由 | VB-CABLE（Win）或 BlackHole 2ch（Mac） | 免费 |
| 翻译软件 | 讯飞同传 + 沉浸式翻译 + Buzz/MacWhisper 免费版 | 软件每月 ¥30–60 |
| 显示 | 笔记本主屏分区 | 0 元 |
| 监听 | 任何有线耳机 | 0 元 |
| **额外硬件** | **领夹麦 BOYA BY-M1（¥99）** | 唯一推荐升级项 |

**总投入**：≤¥500
**核心价值**：升级一根 ¥99 的领夹麦，能让你在线上讲座的现场拾音质量从"勉强能用"升级到"识别率 90%+"。

### 方案档 2：稳健专业（预算 ¥3000–5000，软+耳机+录音笔三件套）

**适用**：每周都接同传/翻译活、希望体验稳定可控、有现场+线上混合需求。

| 项 | 选择 | 价格 |
|---|---|---|
| 主力软件 | 讯飞同传桌面版（按时长充值，年度约 ¥600） | ¥600/年 |
| 备份软件 | MacWhisper Pro €59 / Buzz 免费 | ¥0–500 |
| 浏览器插件 | 沉浸式翻译 Pro | ¥120/年 |
| **AI 翻译耳机** | **时空壶 W4 Pro 或 讯飞 iFLYBUDS Pro 3** | ¥1700–2700 |
| 监听 | 铁三角 ATH-M20x 有线监听耳机 | ¥600 |
| 麦克风 | BOYA BY-M1 领夹麦 | ¥99 |
| 虚拟声卡 | VB-CABLE / BlackHole（免费） | ¥0 |
| 第二屏 | 旧 iPad / 7 寸便携屏 | 0–¥500（看你有没有） |

**总投入**：约 ¥3500–5000
**核心价值**：耳机解决面对面+移动场景，软件解决线上+大型会议场景，监听耳机和领夹麦保证收音质量。这是 80% 译员的最优解。

### 方案档 3：旗舰武装（预算 ¥10000+，软硬+AR 眼镜）

**适用**：高频专业译员、希望 5–10 年技术领先、试用前沿设备的好奇者。

| 项 | 选择 | 价格 |
|---|---|---|
| 软件矩阵 | 讯飞同传 + Soniox API + 沉浸式翻译 Pro + Claude/GPT-4 翻译 | ¥1500–3000/年 |
| AI 翻译耳机 | 时空壶 W4 Pro | ¥2699 |
| AI 录音笔 | 讯飞 SR702 星火版（讲台远距离收音） | ¥2599 |
| **AI 眼镜（HUD）** | **Even Realities G2 或 Halliday Glasses** | ¥3500–5000 |
| 专业麦克风 | 罗德 Rode VideoMic Go II | ¥1099 |
| 监听 | 森海塞尔 HD 25 | ¥2200 |
| 音频路由 | Loopback（Mac）或 VoiceMeeter Banana（Win 免费） | ¥0–800 |
| 第二屏 | XREAL One Pro AR 眼镜（视频串流） | ¥4600 |

**总投入**：约 ¥15000–20000（一次性硬件）+ 年度软件订阅 ¥3000
**核心价值**：你拥有一个完整的"译员战斗系统"：现场用录音笔远距离收音、面对面用翻译耳机、看字幕用 AI 眼镜（不低头）、长时间用监听耳机、备份用 AR 串流眼镜当大屏。

---

## 第四部分：硬件保姆级试用流程

> 下面针对**最常被推荐的几款**给出从开箱到上手的详细步骤。其余款式逻辑类似。

### 4.1 时空壶 Timekettle W4 Pro 试用流程

**官方购买地址**：<https://www.timekettle.com/zh-cn> 或 京东、天猫旗舰店搜"时空壶 W4 Pro"

**第一次开箱（约 30 分钟）**

1. 拆包确认配件：耳机本体（左右各一）、充电盒、Type-C 充电线、说明书
2. 取出耳机自动开机；指示灯闪烁=配对模式
3. 手机扫说明书二维码下载 **Timekettle App**（应用商店搜"Timekettle"也行）
4. App 里注册账号（手机号/邮箱）
5. App → 添加设备 → 选 W4 Pro → 蓝牙配对
6. 给账号充值或激活赠送时长（通常会送几小时翻译时长）

**第一次试用（30 分钟测一遍三种翻译模式）**

7. **面对面同传模式**（你和对方一人戴一只耳机，直接对话）：App → 选 "Face-to-Face" → 设左耳=英语、右耳=中文 → 把右耳给对面 → 开始说话
8. **旁听同传模式**（你戴双耳听讲台）：App → 选 "Listen & Play" → 源语言选 English → 目标语言选中文 → 把手机靠近声源（距讲台 1–3 米最佳）
9. **电话翻译模式**（线上会议）：App → 选 "Phone Call" → 接入 Zoom/Teams → 同传开始
10. **测试要点**：找一段已知 YouTube 演讲视频测延迟和准确率；在嘈杂环境（咖啡厅）测拾音。

**译员上场前 15 分钟检查清单**：
- [ ] 耳机电量 ≥ 50%
- [ ] 充电盒电量 ≥ 50%
- [ ] App 内剩余翻译时长 ≥ 讲座时长 × 2
- [ ] 蓝牙连接稳定（无断连）
- [ ] 手机网络 4G/5G/WiFi 至少一个稳定

### 4.2 科大讯飞 iFLYBUDS Pro 3 / AI 翻译耳机 试用流程

**官方购买地址**：<https://www.iflyrec.com/> → 硬件，或京东/天猫"科大讯飞旗舰店"

**第一次开箱**

1. 拆包：耳机+充电盒+Type-C 线+耳塞备件
2. 手机下载 **viaim**（讯飞会议耳机配套 App，应用商店搜"viaim"）；新款 AI 翻译耳机用"讯飞翻译"App
3. 注册账号（推荐用讯飞统一账号，跟讯飞同传共用）
4. 蓝牙配对（取出耳机自动进入配对模式）

**第一次试用**

5. 进 App 主界面 → 找"同传翻译"或"会议翻译"
6. 选语言对（英→中）
7. 选场景：**会议听翻译 / 面对面 / 电话翻译**
8. 戴上耳机，按耳柄触控键开始
9. 测试一段视频，看延迟（讯飞耳机一般 1–2 秒）

**优势对比**：讯飞耳机的中英术语翻译比时空壶更贴合中文习惯，会议纪要功能更强；时空壶的口音覆盖更广，海外场景更稳。

### 4.3 讯飞 SR702 星火版录音笔 试用流程

**官方购买地址**：<https://www.iflyrec.com/voicepen> 或京东/天猫旗舰店

**第一次开箱**

1. 拆包：录音笔本体+Type-C 线+保护套+SIM 卡针
2. 长按电源键 3 秒开机
3. 屏幕引导设置 WiFi、登录讯飞账号
4. 系统提示更新固件（强烈建议更新到最新版，会增加新语言）

**第一次试用**

5. 主屏点"实时翻译"或"同声传译"
6. 选源/目标语言（英→中）
7. **关键设置**：选择麦克风模式
   - **会议模式**：双麦定向，适合 3 米内
   - **演讲模式**：6 麦阵列，适合远距离讲台（最远 15 米）
   - **采访模式**：双向拾音
8. 把录音笔放在桌面（演讲模式下指向讲台）
9. 屏幕实时显示原文+译文双语字幕
10. 结束后会自动生成总结，可导出为 Word

**译员高阶用法**：把 SR702 当"信号源"放在讲台旁，用 WiFi 把字幕同步到你坐的位置的电脑/平板上看。这相当于一个无线远场拾音器+字幕显示器。

### 4.4 Halliday Glasses（AI 眼镜）试用流程

**官方购买地址**：<https://hallidayglobal.com/>（仅海外发货，国内需海淘转运）

**第一次开箱（约 60 分钟，比想象中复杂）**

1. 拆包：眼镜+控制戒指+充电线+说明书
2. 控制戒指有方向，**戴反了会颠倒**——找到戒指上的小黑标记，朝右手食指外侧
3. 手机下载 **Halliday App**（iOS / 安卓都有）
4. 注册账号（仅支持邮箱）
5. App 引导蓝牙配对眼镜+戒指
6. **关键校准**：DigiWindow 在镜框右上角，需要调整鼻托和角度让你能看到右上角的小绿屏。这一步多数人需要 10–20 分钟反复调
7. 看 YouTube 上 Halliday 官方设置视频是必须的

**第一次试用**

8. App → 设置翻译语言（注意：需要**手动设置**，不会自动检测）
9. 戴上眼镜+戒指 → 戒指上轻点切换到"Translate"模式
10. 源语言英语开始放视频，眼镜右上角出现绿色译文
11. 翻译延迟：评测显示 "a little too slow to be useful for anything other than a very basic conversation"——意思是基本对话能用，专业讲座勉强

**真实评估**：
- ✅ 35g 重量真的接近普通眼镜，长时间戴不累
- ✅ DigiWindow 隐私性好（别人看不到你在读什么）
- ❌ 显示区域非常小（"smartwatch 大小"投到眼角）
- ❌ 长时间专业同传场景**不推荐**作为主力，作为"应急副屏"或"提词器"使用更合适
- ❌ 国内没有官方售后

### 4.5 BOYA BY-M1 领夹麦 试用流程（最便宜也最有效的硬件升级）

**官方购买地址**：京东/天猫搜"BOYA BY-M1"，¥99–149

**第一次开箱**

1. 拆包：麦头+夹子+长线（约 6 米）+ 3.5mm 接头
2. **重要**：BY-M1 是 3.5mm 接头，不是 USB。如果你的笔记本只有耳机+麦克风一体口，需要 **TRRS 转 TRS+TRS 分线**（再花 ¥20）
3. 笔记本是 USB-C 接口的话，需要 **USB-C 转 3.5mm 麦克风转接头**

**第一次试用**

4. 麦头夹在讲者衣领（理想状况）或自己面前桌沿
5. 系统设置 → 声音 → 输入 → 选"麦克风（外部）"
6. 录一段测试音验证音量正常
7. 翻译软件里选这个麦克风作为输入源
8. **对比测试**：先用电脑内置麦克风跑一段讲座视频，再用 BY-M1 跑同样的视频，比对识别准确率——你会震惊于差距

### 4.6 监听耳机（铁三角 ATH-M20x）试用流程

**购买地址**：京东/天猫搜"铁三角 ATH-M20x"，¥600

**为什么不能用蓝牙**：蓝牙耳机延迟通常 100–200ms，对译员是致命的。同传需要听原声"零延迟"，所以必须有线监听。

**接入步骤**

1. 拆包：耳机本体+3.5mm 直插线（不用买额外配件）
2. 直接插笔记本耳机口（笔记本是 USB-C 的话需要转接头）
3. 系统输出选"主扬声器"或"内置音频"
4. 用一种"分流"配置：让原始讲者音频直接送到监听耳机（你听原声），同时复制一路给翻译软件（让它处理）
5. Windows 下用 VoiceMeeter Banana 配置：原始输入 → A1（监听）+ B1（虚拟声卡给翻译软件）
6. Mac 下用 Loopback 配置同上

---

## 第五部分：典型现场配置示例

### 示例 1：线下讲座（讲者在台上，你在听众席当译员）

```
讲台麦克风
  ↓（会议方音控台）
  ↓（3.5mm/USB 线引到你座位）
  ↓
  你的笔记本（USB 输入）
  ├─→ 监听耳机（你左耳听原声）
  └─→ VB-CABLE → 讯飞同传 → 字幕显示在 iPad（你右眼瞄）
                          → 备份：Buzz/MacWhisper（同时跑）
```

如果会议方不给线，备选：
- 把讯飞 SR702 录音笔放在前排"演讲模式"远距离收音 → WiFi 同步到你的电脑

### 示例 2：线上会议（Zoom/Teams 跨国会议）

```
Zoom 音频流
  ↓（VB-CABLE 把系统输出引到虚拟声卡）
  ↓
  讯飞同传（输入选 VB-CABLE）→ 双语字幕投到第二屏
  沉浸式翻译插件（挂在 Zoom 网页版）→ 字幕作为冗余
  ↓
  你戴时空壶 W4 Pro 听翻译播报（可选）
```

### 示例 3：一对一面对面陪同（外宾来访）

```
你和外宾各戴一只时空壶 W4 Pro 耳机
  ↓
  W4 Pro App "Face-to-Face 模式" 处理双向翻译
  ↓
  手机屏幕实时显示双语字幕（备份）
```

不需要电脑、不需要软件、不需要线缆。**这是 AI 翻译耳机最适合的场景，秒杀任何软件方案**。

---

## 第六部分：硬件采购优先级

如果你预算有限，按下面顺序加硬件，每一步都有显著收益：

1. **¥99 — 领夹麦 BOYA BY-M1**：投入产出比 NO.1
2. **¥600 — 监听耳机 ATH-M20x**：保护听力 + 听准原声
3. **¥0 — 虚拟声卡 VB-CABLE / BlackHole**：必装但免费
4. **¥1700–2700 — 时空壶 W4 Pro 或讯飞翻译耳机**：补全面对面+移动场景
5. **¥2599 — 讯飞 SR702 录音笔**：补全远距离讲台收音
6. **¥3500+ — Even Realities G2 或 Halliday**：未来感升级，长时间不累
7. **¥4600 — XREAL One Pro AR 眼镜**：作为大屏字幕的终极形态

每加一项都让你的能力边界扩展一截，而且**前面的项目投入不浪费**——它们只升级特定环节。

---

## 第七部分：硬件采购避坑清单

1. **别买"小品牌网红翻译机"**：除了讯飞、时空壶、华为、有道，其他大多是公模套壳+第三方翻译 API，质量差，售后差。
2. **耳机蓝牙延迟很重要**：买翻译耳机看清楚是不是 LE Audio、是不是 LC3 编码，否则延迟可能会突破 300ms。
3. **AI 眼镜不要买众筹/早鸟**：等正式发售评测出来再下手，避免变板砖。Halliday 第一批就有大量延期发货案例。
4. **跨境购买 AI 眼镜要慎重**：国内大部分 AI 眼镜没有海外版，反过来 Halliday/Even Realities 没有国内官方售后，坏了只能海运维修。
5. **录音笔要看是否支持本地离线翻译**：纯云端翻译机在境外或网络差的环境会废掉。讯飞 SR702、时空壶 W4 Pro 都有离线包。
6. **监听耳机别买"游戏耳机"**：游戏耳机做了大量人声渲染，对监听原声是负优化。一定要买"录音监听级"的型号。
7. **领夹麦的接头要确认**：3.5mm 有 TRRS（4 段，含麦）和 TRS（3 段，仅音频）两种。买之前确认你的电脑/录音设备接口类型。

---

## 第八部分：试用顺序建议（4 个周末，循序渐进）

**第 1 周末：纯软件 + 领夹麦**（投入 ¥99）
- 装好软件三件套（讯飞同传+沉浸式翻译+Buzz/MacWhisper）
- 装领夹麦
- 用 YouTube 演讲视频做基线测试，记录准确率和延迟

**第 2 周末：监听耳机 + 路由配置**（投入 ¥600）
- 接入监听耳机
- 配 VoiceMeeter Banana / Loopback
- 跑一次模拟讲座（找朋友念稿子），完整跑通"听原声+看字幕"双轨

**第 3 周末：AI 翻译耳机**（投入 ¥1700–2700）
- 买时空壶 W4 Pro 或讯飞耳机
- 试三种模式：面对面、旁听、电话
- 对比软件方案的差异和优势

**第 4 周末（可选）：录音笔或 AI 眼镜**
- 视预算和需求决定
- 录音笔（远距离讲台收音）和眼镜（不低头看字幕）选其一先入

---

## 总结：一张选择决策图

```
你的主要场景是？
├─ 线上会议为主 → 软件方案（讯飞+沉浸式+Buzz）+ 监听耳机就够
├─ 一对一面对面陪同 → AI 翻译耳机（时空壶 W4 Pro）+ 手机
├─ 大型讲座现场 → 录音笔（讯飞 SR702）+ 笔记本+监听耳机
├─ 站立讲台旁同传 → 想试 AI 眼镜（Halliday/Even G2，不低头）+ 翻译耳机
└─ 全场景都做 → 旗舰档方案（耳机+录音笔+眼镜+电脑外设）
```

记住：**硬件不是越贵越好，是越匹配场景越好**。¥3000 的时空壶在面对面场景吊打 ¥10000 的 AI 眼镜；但在"站着同传 1.5 小时"的场景里，AI 眼镜可能让你赢回十年视力。

---

## 附录：本指南涉及的硬件官方链接

| 硬件 | 官方/旗舰链接 |
|------|---------------|
| 时空壶 W4 Pro / W4 | <https://www.timekettle.com/zh-cn> |
| 讯飞 iFLYBUDS / AI 翻译耳机 | <https://www.iflybuds.com/> 或讯飞官网 |
| 讯飞 SR702 录音笔 | <https://www.iflyrec.com/voicepen> |
| 讯飞双屏翻译机 | <https://www.iflyrec.com/translator> |
| 华为 FreeBuds Pro 4 | <https://consumer.huawei.com/cn/audio/> |
| 声阔 SoundCore | <https://www.soundcore.com/> |
| Halliday Glasses | <https://hallidayglobal.com/> |
| Even Realities G1/G2 | <https://www.evenrealities.com/> |
| Rokid Glasses | <https://www.rokid.com/> |
| 雷鸟 RayNeo | <https://www.rayneo.com/> |
| 小米 AI 眼镜 | <https://www.mi.com/> |
| 亮亮视野 Leion | <https://www.llvision.com/> |
| INMO 眼镜 | <https://www.inmoglass.com/> |
| XREAL One Pro | <https://www.xreal.com/> |
| BOYA BY-M1（领夹麦） | 京东/天猫 BOYA 旗舰店 |
| 罗德 Rode 麦克风 | <https://rode.com/zh-cn> |
| 铁三角 ATH-M 系列 | <https://www.audio-technica.com.cn/> |
| 森海塞尔 HD 25 | <https://www.sennheiser.com/zh-cn/> |
| VB-CABLE | <https://vb-audio.com/Cable/> |
| BlackHole 2ch | <https://existential.audio/blackhole/> |
| Loopback (Mac) | <https://rogueamoeba.com/loopback/> |
| VoiceMeeter Banana | <https://vb-audio.com/Voicemeeter/banana.htm> |

---

> 试用过程中遇到任何问题（蓝牙不识别、虚拟声卡冲突、AR 眼镜显示区找不准、跨境收货卡关等等），把具体情况发我，可以一对一帮你诊断。


---

## G.2-G.4 软硬一体方案选型与试用攻略

> 收录自 `raw/raw_0428.md`,包含「选型观点1」「选型观点2」「试用攻略观点1」「试用攻略观点2」四份独立调研报告

# 软硬一体方案，选型，观点1

让我先调研一下 2026 年的 AI 同传硬件最新情况，再给你完整方案。很重要的补充。但在推荐硬件之前，必须先纠正一个普遍误解，否则你会买到错的东西。



资料够了。现在我把硬件维度全面整合进选型方案，做成一份完整的"软硬一体"指南。完整指南已经备好，里面把硬件链路、四大类设备、三档预算方案、6 件关键硬件的保姆级试用流程、3 种典型现场配置图、采购避坑清单全部覆盖了。

下面我把**最该先理解的 3 个观点**点给你，这是文档之外、想先建立的"决策大脑"：

## 1. 同传辅助是一条信号链，不是一个软件

讲者声音 → 收音 → 接口 → 软件 → 显示/听音 → 你

链路上**最容易被忽视、却最容易升级的环节是收音端和路由端**。一个 ¥99 的领夹麦能把识别率从 70% 拉到 90%——这个杠杆比换一个 ¥3000 的翻译软件订阅大得多。

很多人花大钱买软件、买耳机、买眼镜，却用电脑内置麦克风收音，等于穿西装配草鞋。**先把链路打通，再考虑奢侈品**。

## 2. 三类硬件各有最适合的"杀手场景"，不要混用

- **AI 翻译耳机（时空壶/讯飞）**：面对面、移动、一对一陪同 —— 不可替代
- **AI 录音笔（讯飞 SR702）**：大讲座现场远距离收讲台 —— 不可替代
- **AI 眼镜（Halliday/Even G2）**：站立讲台旁、不能低头看字幕 —— 不可替代

千万**不要试图用一种硬件覆盖所有场景**。耳机不擅长远距离收音，录音笔不能戴着走，眼镜延迟比电脑高。**让每个硬件做它最擅长的事**。

## 3. AI 眼镜目前还不能当主力，看清楚再下手

我特地查了 Halliday 的多家深度评测——它的翻译延迟"勉强能用于基本对话，专业讲座吃力"，"a little too slow to be useful for anything other than a very basic conversation"。35g 的轻盈是真的，"35g – around 15g lighter than Meta's smart glasses"，但"the field of view was narrow and a bit finicky to find that sweet spot"。

**结论**：如果你做职业同传，**2026 年现在 AI 眼镜还不能替代电脑+耳机做主力**。可以买来当"提词器副屏"或试用前沿，但不要 all in。

------

## 给你的具体行动建议

按你之前说的"Mac+Win 都有、线上线下都有、口音/延迟/简单都在意"，我推荐你按下面顺序走：

**这周末（投入 ¥99）**：装好上一份指南里的软件三件套，再花 ¥99 买根 BOYA BY-M1 领夹麦。**这一步会颠覆你对识别准确率的认知**。

**下个月（投入 ¥600）**：加一副铁三角 ATH-M20x 监听耳机，配好 VoiceMeeter Banana（Win）和 BlackHole（Mac），把"听原声+看字幕"双轨配置跑通。

**3 个月后（投入 ¥1700–2700）**：买一副时空壶 W4 Pro 或讯飞 iFLYBUDS Pro 3。这个时候你已经清楚自己 80% 的场景是什么，能精准选型。

**半年后（视情况）**：如果有大讲座现场需求，加讯飞 SR702；如果想试未来形态，等 Even Realities G2 在国内有官方代理后再下手 Halliday/Even。

------

如果你想我针对**某一个具体设备**做更深的"实测对比"或者"展开试用流程的某个环节"（比如 VoiceMeeter Banana 怎么配双路输出、Halliday 国内怎么海淘转运、SR702 怎么和电脑联动），需要另外针对性的调研。



## 关键认知：你跟"AI 翻译硬件"的目标用户不一样

市面上 99% 的"AI 翻译耳机/眼镜"——Timekettle W4、Pixel Buds、Halliday——都是给**两个不懂彼此语言的普通人对话**用的。它们的核心场景是"你说中文，对方听到英文；对方说英文，你听到中文"。

**但你是专业译员，你的任务是输出译文给观众。**这意味着：

- 你**不需要**耳机里出译文（你自己负责译）
- 你**最需要**的是**眼前看到识别正确的原文 + 参考译文**作为听辨备份
- 你**绝不能**让 AI 翻译声音盖过讲者声音（监听必须干净）

所以对你而言，硬件选型逻辑完全不同：耳机不是为了"听译文"，而是为了"听清原文"；屏幕不是为了"显示给别人看"，而是为了"自己瞄一眼"。

下面我把硬件分成 4 大类，每类讲清楚"译员该买什么、不该买什么"。

------

## 硬件分类与选型（4 大类）

### 第一类：监听耳机（最重要，所有同传必备）

**功能定位**：让你听清讲者的原始声音，没有任何 AI 干扰。

**译员的特殊需求**：

- **半入耳/单耳设计**：很多译员只戴一只耳朵，留一只听自己的声音做监听
- **隔音但不能完全降噪**：完全降噪你听不到自己说话音量
- **有线优先**：蓝牙有不可控延迟，正式场合不能用

**推荐**：

- **铁三角 ATH-M40x / M50x**（约 ¥800–1500）—— 同传译员行业老黄牛，封闭式监听耳机
- **森海塞尔 HD 280 Pro**（约 ¥1000）—— 同传箱里最常见
- **Sony MDR-7506**（约 ¥800）—— 影视和同传通用
- 现场应急：**苹果 EarPods 有线版**（¥150）也能用，关键是有线

**不推荐**：所有 ANC 主动降噪耳机（AirPods Pro、Sony WH-1000XM5）—— 算法会处理音频导致延迟，且降噪有"潮汐感"会让你疲劳。

### 第二类：麦克风（你输出译文用）

**功能定位**：把你的译文清晰送到会场扩音/会议软件。

**推荐**：

- **罗德 Rode Wireless GO II**（约 ¥2500）—— 无线领夹麦，移动场景之王
- **舒尔 Shure MV7+**（约 ¥2000）—— USB+XLR 双接口，台式
- **Blue Yeti**（约 ¥800）—— 入门 USB 麦
- 应急：会议室有的话，直接用会场麦

### 第三类：AI 字幕显示设备（你的"提词器"）

**功能定位**：把翻译软件的双语字幕展示到你眼前，不挡 PPT、不被人看到。

#### 选项 A：手机/平板 + 立架（最简单，强烈推荐先用这个）

- 一部 **iPad mini**（约 ¥4000）或 **二手 iPad**（¥1500）横放
- 立架：**罗技 K-380 立架** 或 **桌面金属立架**（¥30–100）
- 在 iPad 上跑沉浸式翻译/讯飞同传 App 看双语字幕
- **优势**：便宜、皮实、电池久、不会引起 IT 部门怀疑
- **不足**：要低头看

#### 选项 B：AI 眼镜（最酷，但 2026 年还不完全成熟）

| 产品                                     | 价格             | 是否有显示                                           | 适不适合译员                                 |
| ---------------------------------------- | ---------------- | ---------------------------------------------------- | -------------------------------------------- |
| **Halliday DigiWindow**                  | $489（约 ¥3500） | "3.5 英寸隐形显示，40 多种语言实时翻译，35 克轻量化" | ✅ **强烈推荐**，把字幕投在你眼前，对方看不到 |
| **VITURE Luma XR**                       | $499 起          | 有大屏 AR                                            | 适合静坐场景，移动不便                       |
| **Solos AirGo 3**                        | $249             | **无显示，只有音频**                                 | ❌ 译员买它没意义                             |
| **Meta Ray-Ban**                         | $299 起          | 无显示                                               | ❌ 同上                                       |
| **Ray-Ban Display**（Meta，2025 末发布） | $799             | 单眼显示                                             | 可观望，软件生态还在建                       |

> **重要提醒**：**Halliday 是目前唯一一款"在你眼前显示字幕、又像普通眼镜"的产品**。"重 28.5 克，电池 12 小时，包括免费配镜，黑色和玳瑁色"。它就是为"提词、字幕、翻译"这种场景设计的，跟你的需求高度吻合。

> 但 **2026 年初的成熟度提示**：Halliday 是创业公司产品（CES 2025 发布、2025 Q1 开始发货），中文支持目前以转写为主，长时高强度使用稳定性还在被市场验证。**我的建议是先用方案 A（iPad 立架）跑半年，验证你的工作流没问题之后，再考虑升级到 Halliday 这种眼镜。**

#### 选项 C：第二屏笔记本/平板

最便宜：拿你的旧手机/旧平板就行。我前一份指南里讲过的"双屏"思路。

### 第四类：音频路由硬件（让翻译软件听到讲者）

**功能定位**：解决"翻译软件听不到电脑里播放的会议声音"这个最大坑。

#### 软件方案（免费，前面讲过）

- Win：VB-CABLE 或立体声混音
- Mac：BlackHole 2ch

#### 硬件方案（更稳定，约 ¥300–1500）

- **USB 声卡（Behringer UCA222）**（¥200）—— 最便宜的有线音频环回方案
- **Loopback 软件**（Mac，$110）—— 付费但配置极方便
- **专业 USB 音频接口（Focusrite Scarlett Solo）**（¥1200）—— 有麦克风又有线性输入，一台搞定输入输出
- **小型混音台（Yamaha MG06）**（¥1500）—— 现场场景多时最稳

------

## 三档预算的"软硬一体"方案

### 入门档（总投入 ¥0–500，立即可上手）

**适合**：先验证工作流是否成立，不想花钱。

| 项目     | 选择                                    | 备注                 |
| -------- | --------------------------------------- | -------------------- |
| 字幕显示 | 手机或现有平板横放                      | 桌面立个手机支架就行 |
| 监听耳机 | 现有的有线耳机                          | 苹果 EarPods 也凑合  |
| 麦克风   | 笔记本内置麦或耳机麦                    | 应付小型场合         |
| 音频路由 | 系统自带"立体声混音"/BlackHole          | 免费                 |
| 软件     | 讯飞同传 + 沉浸式翻译 + Buzz/MacWhisper | 全部免费起步         |





# 软硬一体方案，选型，观点2

下面这版是把**软件 + 硬件 + 可穿戴设备 + 现场音频链路**放在一起考虑的“小白选型方案”和“保姆级试用方案”。

先给你核心结论：

**讲座同传辅助的最佳软硬件组合，不是 AI 耳机或 AI 眼镜单独解决，而是：清晰收音设备 + 电脑端实时转写翻译软件 + 可选的耳机/眼镜显示或监听设备。**

AI 翻译耳机更适合**一对一交流**；AI 眼镜更适合**把字幕投到眼前**；会议录音器和无线麦克风更适合**提高音频质量**。而你的场景最怕的是：讲者有口音、现场混响、音箱声音糊、离讲者远。解决这些问题，优先级是：

**音频清晰度 ＞ 软件翻译质量 ＞ 显示方式 ＞ 可穿戴酷不酷。**

------

# 一、软硬一体小白选型总方案

## 方案 A：最推荐，个人译员电脑辅助方案

适合：你在电脑前做同传，看屏幕辅助，追求稳定。

**硬件：**

1. 笔记本电脑，建议 MacBook M 系列或 Windows 高性能本。
2. 有线监听耳机，优先于蓝牙耳机。
3. 外接 USB 麦克风或无线麦克风。
4. 可选：Plaud Note / NotePin 做会后备份记录。
5. 可选：手机或平板作为第二屏。

**软件：**

1. 主力：JotMe 或 Akkadu。
2. 中文备份：讯飞同传。
3. 系统兜底：Windows Live Captions。
4. 会后复盘：Buzz / Plaud / 讯飞听见。

**为什么这是最稳的？**

因为你可以同时看到英文原文和中文译文，延迟也比耳机“听译音频”更可控。JotMe 和 Akkadu 这类桌面工具适合捕获电脑音频并输出字幕；讯飞同传适合中文/中英场景；Windows Live Captions 适合免费兜底。

**推荐度：★★★★★**

------

## 方案 B：正式线下讲座方案

适合：你在现场做讲座同传，讲者在台上，声音通过音响系统放出来。

**硬件：**

1. 笔记本电脑。
2. 有线监听耳机。
3. USB 声卡 / USB 音频采集器。
4. 从会场调音台拿一路音频输出。
5. 备用无线麦克风或录音笔。
6. 手机热点备用。
7. 可选：Plaud Note Pro / iFLYTEK 录音设备做备份。

**软件：**

1. 活动级主力：KUDO 或 Wordly。
2. 个人字幕备份：JotMe 或 Akkadu。
3. 中文备份：讯飞同传。

**最重要的一点：**

如果你能从会场调音台拿到讲者麦克风的干净音频，识别准确率会明显高于“电脑麦克风听现场音箱”。正式讲座一定要优先争取这一路音频。

**推荐度：★★★★★**

------

## 方案 C：小白低预算方案

适合：预算有限，但想先体验。

**硬件：**

1. 现有电脑。
2. 普通有线耳机。
3. 手机备用录音。
4. 可选：几十到几百元的 USB 麦克风。

**软件：**

1. Windows Live Captions。
2. JotMe / Akkadu 免费额度。
3. 讯飞同传每日免费额度。
4. Buzz 本地转写。

**推荐度：★★★☆☆**

可以练习和试水，但正式讲座不建议只靠它。

------

## 方案 D：可穿戴字幕方案，AI 眼镜路线

适合：你不想一直低头看电脑，希望字幕出现在眼前。

**硬件：**

1. Even Realities G1 / G2 这类带显示的智能眼镜。
2. 手机。
3. 蓝牙耳机或有线监听耳机。
4. 电脑端软件作为备份。

**软件：**

1. 眼镜自带翻译/字幕功能。
2. 手机 App。
3. 电脑端 JotMe / Akkadu / 讯飞同传作为主备份。

Even Realities G1 的定位是带抬头显示的智能眼镜，可显示通知、导航、翻译、AI 辅助等；但评测也指出它不少功能依赖手机，翻译潜力大但仍有局限。([Engadget](https://www.engadget.com/wearables/even-realities-g1-review-limited-but-effective-smart-glasses-140059586.html?utm_source=chatgpt.com))

**推荐度：★★★☆☆**

适合辅助显示，不建议作为正式讲座唯一方案。

------

## 方案 E：AI 翻译耳机路线

适合：一对一交流、会后问答、嘉宾沟通、商务洽谈。

**硬件：**

1. Timekettle W4 Pro / W4 / WT2 Edge / M3。
2. iFLYTEK AI Translation Earbuds。
3. 手机 App。
4. 备用普通耳机。

Timekettle W4 Pro 官方说明有 One-on-One、Listen & Play、Media Translation 三种模式；W4 Pro 支持多语言和多口音，偏商务/交流场景。([Timekettle](https://www.timekettle.co/products/w4-pro-ai-interpreter-earbuds-2026?utm_source=chatgpt.com)) iFLYTEK AI Translation Earbuds 官方说明支持一对一实时翻译，每人戴一只耳机，系统自动识别说话人，并宣传最快 0.2 秒响应。([iflytek.com](https://www.iflytek.com/en/products/ai-wearables/ai-translation-earbuds.html?utm_source=chatgpt.com))

**但注意：**

AI 翻译耳机多数更适合**近距离对话**，不适合你坐在台下听远处讲者。讲座场景里，讲者不会戴你的耳机，耳机麦克风也未必能清楚收台上声音。

**推荐度：★★★☆☆**

适合买来处理嘉宾沟通和会后交流，不建议作为讲座同传主力。

------

# 二、硬件产品推荐

## 1. AI 翻译耳机 / 眼镜类

### [Timekettle W4 Pro AI Interpreter Earbuds]

### (https://www.timekettle.co/products/w4-pro-ai-interpreter-earbuds-2026?variant=50185754378471&utm_source=chatgpt.com)

#### 商务一对一

*$449.00*

### [Timekettle WT2 Edge Real-Time Translator Earbuds]

### (https://www.walmart.com/ip/Timekettle-WT2-Edge-Real-Time-Translator-Earbuds-AI-Two-Way-Simultaneous-Language-Earbuds-40-Languages-93-Accent-Bundle-Accessories/20091254661?wmlspartner=wlpa&selectedSellerId=103083065&utm_source=chatgpt.com)

#### 成熟双耳方案

*$309.00*

### [Timekettle M3 Translation Earbuds]

### (https://www.timekettle.co/products/m3-travel-translator-earbuds?variant=44126384783591&utm_source=chatgpt.com)

#### 入门便宜

*$104.99*

### [Timekettle X1 AI Interpreter Hub]

### (https://www.timekettle.co/products/x1-ai-interpreter-hub?utm_source=chatgpt.com)

#### 多人会议枢纽

*$699.99*

### [Even Realities G1 Smart Glasses]

### (https://www.evenrealities.com/g1?utm_source=chatgpt.com)

#### 眼前字幕

*$499.00*

### 怎么选？

**Timekettle W4 Pro**
适合商务一对一、洽谈、跨语言沟通。它的重点是双人自然对话，不是台下远距离听讲座。SoundGuys 2026 年榜单把 Timekettle W4 Pro 评为最佳整体翻译耳机，并强调 One-on-One Mode 的自然对话体验。([soundguys.com](https://www.soundguys.com/best-translation-earbuds-2-152438/?utm_source=chatgpt.com))

**Timekettle WT2 Edge**
适合一对一戴耳机互译，价格比 W4 Pro 通常低一些。它更像成熟的翻译耳机方案，适合小白体验“每人一只耳机”的翻译流程。

**Timekettle M3**
适合预算有限、想入门体验翻译耳机的人。它也可以当普通蓝牙耳机用，但专业同传辅助能力不要期待太高。

**Timekettle X1 AI Interpreter Hub**
适合多人会议或小型圆桌交流。它不是最便宜，但比普通耳机更偏“会议翻译硬件”。

**Even Realities G1 / G2**
适合你想把字幕显示在眼前，减少低头看屏幕。Wired 对 G1 的评测提到它有小型抬头显示，可用于实时翻译、导航、AI 助手和提词器，但也指出翻译更适合一对一且还需优化。([WIRED](https://www.wired.com/review/review-even-realities-g1-smart-glasses?utm_source=chatgpt.com))

------

## 2. 录音、拾音、麦克风类

这类设备对你的场景反而更重要，因为它们决定软件听到的声音是否清楚。

### [PLAUD NotePin AI Wearable Recorder](https://www.plaud.ai/products/plaud-notepin?variant=49655612408127&utm_source=chatgpt.com)

#### 可穿戴记录

*$126.99*

### [PLAUD Note Pro AI Voice Recorder](https://www.plaud.ai/products/plaud-note-pro?variant=52693362835819&country=US&currency=USD&utm_source=chatgpt.com)

#### 大空间记录

*$189.00*

### [PLAUD Note AI Voice Recorder](https://www.walmart.com/ip/PLAUD-NOTE-AI-Voice-Recorder-App-Control-Transcribe-Summarize-Empowered-ChatGPT-Support-57-Languages-64GB-Memory-Audio-Recorder-Lectures-Meetings-Cal/6610220534?wmlspartner=wlpa&selectedSellerId=102501229&selectedOfferId=81EDAAF00D743CC280B7BE650DCC197A&conditionGroupCode=1&utm_source=chatgpt.com)

#### 卡片录音器

*$126.99*

### [DJI Mic 2 Wireless Microphone](https://www.microcenter.com/product/675887/Mic_2_2-Person_Wireless_Lavalier_Microphone_System-Recorder_-_1_Transmitters_1_Receiver;_Noise_Cancelling;_48kHz_32-bit_Float_Internal_Recording;_820_?utm_source=chatgpt.com)

#### 无线拾音

*$129.99*

### [RØDE Wireless Micro](https://rode.com/en-us/products/wireless-micro?variant_sku=WIMICROCRED&utm_source=chatgpt.com)

#### 手机直连

*$99.00*

### [iFLYTEK AI Recorder S6](https://store.iflytek.com/products/iflytek-ai-recorder-s6?currency=USD&sku=18073898807284591997262470&utm_source=chatgpt.com)

#### 中文会议

*$399.00*

### 怎么选？

**PLAUD NotePin**
适合戴在身上记录会议、访谈、课后复盘。官方说明 NotePin 是可穿戴 AI 记录器，支持 112 种语言转写、说话人标签、自定义词汇，并有每月免费 AI 转写分钟数。([Plaud.ai US](https://www.plaud.ai/products/notepin?srsltid=AfmBOopc-r7lRE3okXvb0sT_7FIYTYYG97SYrTlHrm6rmTMYdVdwtgsR&utm_source=chatgpt.com))

**PLAUD Note / Note Pro**
适合放在桌面、贴在手机背面或会议桌上录音，偏“会后转写总结”。Plaud 官方称其产品覆盖线下、电话和在线会议工作流，支持转写、总结和行动项提取。([Plaud.ai US](https://www.plaud.ai/?srsltid=AfmBOooW8vZ_B1YrUcp2FirY--usf37fXcVjkPnv6NaJINJDef4dGKSE&utm_source=chatgpt.com))

**DJI Mic 2 / RØDE Wireless Micro**
适合你想把讲者声音收得更清楚。无线麦克风不能自动翻译，但它能极大改善输入音频。软件再强，如果听到的是混响和噪声，也会翻错。

**iFLYTEK AI Recorder S6**
适合中文会议、国内场景、会后整理。它更偏会议记录/转写设备，不是替代同传软件的主力字幕屏。

------

# 三、硬件选型的关键判断

## 1. AI 耳机不是讲座主力

AI 翻译耳机适合：

- 两个人面对面交流；
- 商务洽谈；
- 嘉宾接待；
- 会后问答；
- 旅游和日常沟通。

不适合：

- 台下远距离听讲座；
- 讲者声音从音箱里出来；
- 多人连续发言；
- 需要你同时看英文原文和中文译文；
- 需要非常稳定的专业同传辅助。

原因很简单：很多翻译耳机的理想使用方式是**双方各戴一只耳机**。讲座里，讲者通常不会戴你的耳机。

------

## 2. AI 眼镜适合显示，不适合单独识别

AI 眼镜适合：

- 你不方便低头看屏幕；
- 你想把提示词、字幕、翻译显示在眼前；
- 你做主持、演讲、接待，需要轻量提词。

不适合：

- 完全替代电脑字幕；
- 高风险正式同传；
- 远距离、嘈杂会场；
- 快速、重口音、专业术语密集讲座。

Even Realities G1 这类眼镜的优点是显示自然、解放双手；缺点是依赖手机、翻译功能还有局限。([Engadget](https://www.engadget.com/wearables/even-realities-g1-review-limited-but-effective-smart-glasses-140059586.html?utm_source=chatgpt.com))

------

## 3. 录音器和麦克风是最容易被低估的部分

如果你只能买一个硬件，我反而建议优先买：

**好的拾音设备，而不是 AI 耳机。**

因为你的任务是“听懂讲座并辅助同传”，不是“和对方互相戴耳机聊天”。讲座场景中最重要的是把清晰的讲者声音输入电脑或手机。

------

# 四、按预算给你软硬件组合

## 预算 0–500 元：最低成本体验

适合：先练习，不做正式活动。

**硬件：**

- 现有电脑；
- 有线耳机；
- 手机备用录音；
- 可选普通 USB 麦克风。

**软件：**

- Windows Live Captions；
- 讯飞同传免费额度；
- JotMe / Akkadu 试用；
- Buzz。

**操作方式：**

电脑播放讲座音频 → 软件识别 → 屏幕显示英文和中文 → 手机录音备份。

**不推荐买：**

几十元“160 种语言 AI 翻译眼镜/耳机”。这类产品参数夸张、品牌不明、评价少，正式场景风险很高。

------

## 预算 500–1500 元：个人小白推荐档

适合：你开始认真做同传辅助。

**硬件：**

- 有线监听耳机；
- PLAUD NotePin 或 PLAUD Note；
- 入门 USB 麦克风；
- 可选：Timekettle M3。

**软件：**

- JotMe 或 Akkadu；
- 讯飞同传；
- Windows Live Captions。

**推荐组合：**

**JotMe / Akkadu + 有线耳机 + PLAUD NotePin + 讯飞同传备份。**

这个档位不追求“酷”，追求“能用”。

------

## 预算 1500–4000 元：强烈推荐档

适合：正式讲座前的个人装备。

**硬件：**

- 高质量有线监听耳机；
- DJI Mic 2 或 RØDE Wireless Micro；
- PLAUD Note / NotePin；
- 可选 Timekettle WT2 Edge / W4；
- 手机热点备用。

**软件：**

- JotMe / Akkadu 主力；
- 讯飞同传中文备份；
- Buzz 会后复盘；
- 如活动正式，联系 Wordly 或 KUDO。

**推荐组合：**

**DJI Mic 2 / RØDE Wireless Micro + JotMe/Akkadu + 讯飞同传 + PLAUD 备份。**

这是我认为最适合你的“个人专业辅助包”。

------

## 预算 4000 元以上：软硬一体正式方案

适合：付费讲座、商业会议、不能翻车的活动。

**硬件：**

- 笔记本电脑；
- 有线监听耳机；
- USB 声卡 / 音频采集器；
- 会场调音台音频输出线；
- DJI Mic 2 / RØDE Wireless Micro 备用；
- PLAUD Note Pro 或 iFLYTEK 录音设备备份；
- 可选 Even Realities G1/G2 做眼前字幕；
- 可选 Timekettle W4 Pro 做嘉宾一对一沟通。

**软件：**

- KUDO 或 Wordly 做正式主通道；
- JotMe 或 Akkadu 做个人备份；
- 讯飞同传做中文场景备份；
- Buzz/Plaud/讯飞听见做会后复盘。

**推荐组合：**

**Wordly/KUDO + 会场调音台音频 + JotMe/Akkadu + 有线监听 + PLAUD 备份。**

------

# 五、考虑硬件后的最佳总排名

| 排名 | 方案                                            | 适合程度 | 核心理由                       |
| ---- | ----------------------------------------------- | -------- | ------------------------------ |
| 1    | **电脑端软件 + 清晰音频输入 + 有线耳机**        | ★★★★★    | 最稳、最低延迟、最适合同传     |
| 2    | **会场调音台音频 + KUDO/Wordly + 个人字幕备份** | ★★★★★    | 正式活动最佳                   |
| 3    | **JotMe/Akkadu + DJI/RØDE 麦克风 + Plaud 备份** | ★★★★☆    | 个人专业方案                   |
| 4    | **讯飞同传 + iFLYTEK/Plaud 设备**               | ★★★★☆    | 国内中文场景好                 |
| 5    | **Even Realities G1/G2 眼镜 + 电脑软件备份**    | ★★★☆☆    | 眼前字幕很方便，但不能单独依赖 |
| 6    | **Timekettle/iFLYTEK 翻译耳机**                 | ★★★☆☆    | 一对一好，讲座主力一般         |
| 7    | **只用免费软件 + 普通电脑麦克风**               | ★★☆☆☆    | 可练习，不适合正式场景         |

------

# 六、软硬一体小白试用体验保姆级方案

下面按“你完全没经验”的方式来。

------

## 第 0 步：先准备测试材料

你需要准备 4 段音频：

1. **英文重口音讲座 3 分钟**
   例如印度、东欧、东南亚口音。
2. **正常英文演讲 3 分钟**
   用来对比基础准确率。
3. **中文普通话 2 分钟**
   测中文识别。
4. **你的真实专业领域内容 3 分钟**
   包含术语、人名、机构名、数字。

每个设备都用同一批材料测试，否则你无法比较。

------

## 第 1 步：先测“电脑软件 + 普通耳机”

目标：先知道不买硬件时，软件表现如何。

**设备：**

- 电脑；
- 有线耳机；
- JotMe 或 Akkadu；
- 讯飞同传；
- Windows Live Captions。

**操作：**

1. 打开电脑。
2. 戴上有线耳机。
3. 打开 JotMe 或 Akkadu。
4. 设置：
   - 源语言：English
   - 目标语言：Simplified Chinese
5. 播放英文重口音音频。
6. 记录三个时间：
   - 英文字幕几秒出现；
   - 中文翻译几秒出现；
   - 是否漏掉数字和人名。
7. 换讯飞同传再测一次。
8. 换 Windows Live Captions 再测一次。

**记录表：**

| 工具                  | 英文字幕延迟 | 中文翻译延迟 | 人名数字准确 | 操作难度 | 备注 |
| --------------------- | ------------ | ------------ | ------------ | -------- | ---- |
| JotMe                 |              |              |              |          |      |
| Akkadu                |              |              |              |          |      |
| 讯飞同传              |              |              |              |          |      |
| Windows Live Captions |              |              |              |          |      |

**合格标准：**

- 英文字幕：5 秒以内；
- 中文翻译：8 秒以内；
- 关键数字、人名、术语不要连续错；
- 字幕窗口不挡住你的工作区。

------

## 第 2 步：测试 AI 翻译耳机

目标：确认它是否适合你，而不是被广告吸引。

**推荐先试：**

- Timekettle W4 Pro / WT2 Edge / M3；
- iFLYTEK AI Translation Earbuds。

**小白测试方法：一对一模式**

1. 给自己戴一只耳机。
2. 给对方戴另一只耳机。
3. 打开配套 App。
4. 选择语言：
   - 你：Chinese
   - 对方：English
5. 让对方自然说 1 分钟英文。
6. 你听中文翻译。
7. 你用中文回答。
8. 对方听英文翻译。

**你要观察：**

| 测试项           | 通过标准          |
| ---------------- | ----------------- |
| 是否需要轮流说   | 越自然越好        |
| 是否经常断句错误 | 少断句更好        |
| 是否能处理插话   | 能处理更好        |
| 是否能处理口音   | 重口音仍能抓大意  |
| 是否适合长时间戴 | 至少 1 小时不难受 |

**再做讲座模拟测试：**

1. 不给讲者戴耳机。
2. 你自己戴耳机。
3. 让电脑外放英文讲座音频。
4. 看耳机是否能识别并翻译。

**大概率结果：**

一对一不错，讲座远距离一般。
这就是为什么我不建议你把 AI 翻译耳机作为讲座主力。

------

## 第 3 步：测试 AI 眼镜

目标：确认“眼前字幕”是否真的能提高你的同传效率。

**推荐先试：**

- Even Realities G1 / G2。

**小白测试方法：**

1. 给眼镜充满电。
2. 安装官方 App。
3. 手机蓝牙连接眼镜。
4. 打开翻译或字幕功能。
5. 设置：
   - English → Chinese
6. 播放英文讲座音频。
7. 看眼镜里是否能稳定显示字幕。
8. 同时打开电脑端 JotMe/Akkadu，比较两边结果。

**你要观察：**

| 测试项                   | 通过标准         |
| ------------------------ | ---------------- |
| 字幕是否看得清           | 不费眼           |
| 延迟是否低               | 不明显慢于电脑   |
| 是否头晕                 | 30 分钟不累      |
| 是否依赖手机             | 依赖越少越好     |
| 字幕行数是否够           | 至少能看完整短句 |
| 是否可同时显示原文和译文 | 对同传很重要     |

**非常重要：**

AI 眼镜不是为了“翻译准确率最高”，而是为了“显示方式更方便”。
如果它翻译一般，但显示舒服，你可以让电脑端软件做主翻译，眼镜做辅助提示。

------

## 第 4 步：测试录音器 / 可穿戴记录器

目标：确认会后有没有可靠文字记录，必要时也可做备份音频。

**推荐先试：**

- PLAUD NotePin；
- PLAUD Note / Note Pro；
- iFLYTEK AI Recorder S6。

**小白测试方法：**

1. 给设备充满电。
2. 安装官方 App。
3. 绑定设备。
4. 把设备放在：
   - 讲者附近，效果最好；
   - 会议桌中央，次之；
   - 你身上，适合个人记录，但离讲者远时效果一般。
5. 开始录音。
6. 播放 5 分钟英文讲座。
7. 停止录音。
8. 在 App 里生成转写和总结。
9. 查看是否支持翻译成中文。

**你要观察：**

| 测试项               | 通过标准                    |
| -------------------- | --------------------------- |
| 录音是否清楚         | 回放能听清每句话            |
| 转写是否准确         | 人名数字不乱                |
| 是否能分辨说话人     | 多人场景有用                |
| 是否能导出           | TXT / DOCX / PDF 越方便越好 |
| 是否有免费分钟数限制 | 影响长期成本                |

**定位：**

这类设备更适合**会后整理和备份**，不是实时同传主屏幕。

------

## 第 5 步：测试无线麦克风

目标：提升识别系统听到的声音质量。

**推荐：**

- DJI Mic 2；
- RØDE Wireless Micro；
- RØDE Wireless GO 系列。

**小白测试方法：**

### 情况 1：你能让讲者夹麦

1. 把无线麦克风发射器夹在讲者衣领上。
2. 接收器插到电脑或手机。
3. 在 JotMe/Akkadu/讯飞同传里选择这个麦克风作为输入。
4. 让讲者讲话。
5. 看转写是否明显更准。

这是最好的情况。

### 情况 2：不能给讲者夹麦

1. 把麦克风放在离音箱或讲台较近的位置。
2. 接收器接电脑。
3. 软件选择该麦克风。
4. 测试字幕。

效果不如夹在讲者身上，但通常比电脑内置麦克风好。

### 情况 3：能接会场调音台

1. 问音响师要一路输出。
2. 用线接到 USB 声卡或音频采集器。
3. 电脑选择这一路音频输入。
4. 软件识别。

这是正式讲座最优解。

------

# 七、不同场景的具体装备清单

## 场景 1：你在线上听英文讲座并做同传

**买不买硬件？**
可以少买。

**推荐：**

- 电脑；
- 有线耳机；
- JotMe/Akkadu；
- 讯飞同传；
- Windows Live Captions；
- Plaud 可选。

**不必买：**

- AI 翻译耳机；
- AI 眼镜；
- 无线麦克风。

**原因：**

线上讲座的音频已经在电脑里，关键是软件捕获系统音频，不是再用麦克风二次收音。

------

## 场景 2：你在线下会场听台上英文讲座

**推荐装备：**

- 笔记本电脑；
- 有线监听耳机；
- DJI Mic 2 / RØDE Wireless Micro；
- USB 声卡或音频采集器；
- JotMe/Akkadu；
- 讯飞同传；
- Plaud 录音备份。

**最佳音频链路：**

讲者麦克风 → 会场调音台 → USB 声卡 → 电脑 → JotMe/Akkadu/讯飞同传 → 你看双语字幕。

**备份链路：**

会场音箱 → 无线麦克风/录音器 → 电脑或手机 → 备用字幕软件。

------

## 场景 3：你需要边走边和外国嘉宾交流

**推荐装备：**

- Timekettle W4 Pro / WT2 Edge；
- iFLYTEK AI Translation Earbuds；
- 手机；
- 普通蓝牙耳机备用。

**推荐软件：**

- 耳机官方 App；
- Microsoft Translator；
- Google Translate。

**不推荐：**

- 电脑端 JotMe/Akkadu，因为移动交流不方便。

------

## 场景 4：你需要低头不方便，希望眼前看字幕

**推荐装备：**

- Even Realities G1/G2；
- 手机；
- 电脑端字幕软件备份；
- 有线或蓝牙耳机。

**推荐软件：**

- 眼镜官方 App；
- JotMe/Akkadu；
- 讯飞同传。

**使用方式：**

眼镜负责看短提示，电脑负责看完整双语文本。

------

# 八、小白购买前避坑清单

## 1. 不要相信“0 延迟同声传译”

真正的实时语音识别和翻译都有延迟。能做到 2–6 秒稳定输出，已经很实用。

## 2. 不要只看“支持 160 种语言”

你只需要看：

- English → Simplified Chinese；
- Chinese → English；
- 是否支持口音；
- 是否支持专业术语；
- 是否能导出文本；
- 是否能捕获电脑音频。

## 3. 不要买无品牌超低价 AI 眼镜/耳机做正式用途

如果一个产品几十美元，却宣传“160 语言实时同传、AI 眼镜、专业会议翻译”，要非常谨慎。正式用途优先选评价数量多、品牌稳定、可退货的产品。

## 4. 不要忽略隐私和授权

讲座、会议、课堂、商务谈判中录音和转写可能涉及隐私、合同或当地法律。正式使用前应获得主办方、讲者或相关人员许可。

## 5. 不要只测试安静房间

一定要模拟真实环境：

- 远距离；
- 音箱外放；
- 有混响；
- 有掌声；
- 有口音；
- 有专业术语；
- 有语速变化。

------

# 九、我建议你最终采用的软硬件组合

## 最实用个人组合

**JotMe 或 Akkadu + 讯飞同传 + 有线耳机 + PLAUD NotePin/Note + Windows Live Captions。**

适合你从零开始，成本可控，最容易上手。

------

## 最稳正式讲座组合

**KUDO 或 Wordly + 会场调音台音频输入 + JotMe/Akkadu 个人备份 + 讯飞同传中文备份 + PLAUD/录音器会后备份。**

适合重要讲座、付费活动、不能出错的场景。

------

## 最酷但不建议单独依赖的组合

**Even Realities G1/G2 + Timekettle/iFLYTEK 翻译耳机 + 手机 App。**

适合移动交流、嘉宾接待、眼前字幕体验，但不建议作为讲座同传主力。

------

# 十、最终小白试用顺序

你可以按这个顺序来：

1. **先试软件：JotMe / Akkadu / 讯飞同传。**
2. **再试免费备份：Windows Live Captions / Buzz。**
3. **再试录音设备：PLAUD NotePin 或 Note。**
4. **再试拾音设备：DJI Mic 2 或 RØDE Wireless Micro。**
5. **如果经常一对一接待外宾，再买 Timekettle 或 iFLYTEK 翻译耳机。**
6. **如果你非常想要眼前字幕，再考虑 Even Realities G1/G2。**
7. **如果是正式讲座，联系 KUDO 或 Wordly，并要求 demo。**

我的最终建议是：

**先不要急着买 AI 耳机或 AI 眼镜。先把“电脑端实时翻译软件 + 清晰音频输入 + 有线监听 + 录音备份”这套跑通。**
这套跑通以后，AI 耳机和 AI 眼镜才是锦上添花。



# 软硬一体方案，试用攻略，观点1





# 软硬一体方案，试用攻略，观点2

可以。下面我把上面方案里提到的主要软件、硬件和评测/说明出处，整理成**“带出处 URL 的版本”**。价格、套餐、功能、评分经常变化，购买或正式使用前建议以官网和应用商店页面为准。

------

# 一、软件类出处 URL

## 1. JotMe

**用途：** 个人电脑端实时转写、翻译、会议记录，适合你作为译员自己看字幕辅助。

- 官网：JotMe（https://www.jotme.io/）
- Mac 下载页：JotMe Download for Mac（https://www.jotme.io/download-for-mac）
- 产品说明中提到支持桌面端、实时翻译、转写、会议笔记等功能（https://www.jotme.io/）

------

## 2. Akkadu AI Subtitles

**用途：** 桌面悬浮字幕，适合会议、直播、视频、课程等场景。

- Akkadu 官网：Akkadu AI Subtitles（https://www.akkadu.ai/）
- 第三方工具页介绍 Akkadu 使用方式，包括下载安装、注册、选择语言、Computer Sound 等（https://www.toolify.ai/compare/akkadu-ai-subtitles-vs-agentmark）

------

## 3. 讯飞同传

**用途：** 国内中文/中英场景，实时转写、翻译、同传字幕上屏。

- 讯飞同传官网（https://tongchuan.iflyrec.com/）
- 讯飞同传下载页（https://tongchuan.iflyrec.com/download.html）
- 微软应用商店：讯飞同传 Windows 版，页面显示个人版每日免费 20 分钟、超出按分钟收费等信息（https://apps.microsoft.com/detail/xpdcs234mjxzfw?gl=CN&hl=zh-CN）

------

## 4. 讯飞听见

**用途：** 录音转文字、会后整理、音视频转写。

- 讯飞听见官网（https://www.iflyrec.com/）
- 讯飞听见帮助中心，包含音视频转文字、转写速度、使用说明等（https://www.iflyrec.com/helpCenter_guide/helpCenter_guide.html）

------

## 5. Windows Live Captions / Copilot+ PC Live Translation

**用途：** Windows 系统级实时字幕，适合免费兜底。

- Microsoft 官方说明：Use live captions to better understand audio（https://support.microsoft.com/en-us/windows/use-live-captions-to-better-understand-audio-b52da59c-14b8-4031-aeeb-f6a47e6055df）
- The Verge 关于 Copilot+ PC live captions / translation 扩展说明（https://www.theverge.com/news/640028/microsoft-copilot-plus-pcs-ai-intel-amd-rollout）

------

## 6. Buzz Captions

**用途：** 开源/本地 Whisper 转写和翻译，适合免费备份、会后复盘。

- Buzz 官网（https://buzzcaptions.com/）
- Buzz GitHub 项目（https://github.com/chidiwilliams/buzz）
- Buzz GitHub Releases 下载页（https://github.com/chidiwilliams/buzz/releases）

------

## 7. Speech-Translate

**用途：** 开源实时语音转写与翻译，适合技术用户。

- GitHub 项目：Speech-Translate（https://github.com/Dadangdut33/Speech-Translate）

------

## 8. WhisperLive

**用途：** 技术型近实时 Whisper 转写系统，适合技术人员部署。

- GitHub 项目：WhisperLive（https://github.com/collabora/WhisperLive）
- SourceForge 镜像/说明页，提到 Faster-Whisper、TensorRT、OpenVINO 等后端相关内容（[https://sourceforge.net/projects/whisper-cpp.mirror/files/v1.8.3/v1.8.3%20source%20code.zip/download）](https://sourceforge.net/projects/whisper-cpp.mirror/files/v1.8.3/v1.8.3 source code.zip/download）)

------

## 9. KUDO AI

**用途：** 正式会议、讲座、活动级 AI 翻译/人工同传平台。

- KUDO 官网（https://kudo.ai/）
- KUDO AI Speech Translator 页面（https://kudo.ai/solutions/kudo-ai-speech-translator/）
- KUDO Pricing / Plans 页面（https://kudo.ai/pricing-plans-and-features/）

------

## 10. Wordly AI

**用途：** 会议和活动实时 AI 翻译、字幕、转写、总结。

- Wordly 官网（https://www.wordly.ai/）
- Wordly Pricing 页面（https://www.wordly.ai/pricing）
- Wordly Buy It Now 页面（https://www.wordly.ai/buy-it-now）

------

## 11. Interprefy

**用途：** 企业级会议翻译、AI speech translation、远程同传、人工译员资源。

- Interprefy 官网（https://www.interprefy.com/）
- Interprefy AI Speech Translator 页面（https://www.interprefy.com/solutions/event-ai-speech-translator）
- Interprefy 关于 Teams 翻译选项的说明文章（https://www.interprefy.com/resources/blog/live-translation-options-for-ms-teams-2025-interpretation-and-ai-captions）

------

## 12. DeepL Voice

**用途：** Teams / Zoom 会议实时字幕翻译，适合关注高质量翻译的人。

- DeepL Voice 产品页（https://www.deepl.com/en/products/voice）
- DeepL Voice for Meetings 页面（https://www.deepl.com/en/products/voice/deepl-voice-for-meetings）
- Zoom Marketplace 上的 DeepL Voice 页面（https://marketplace.zoom.us/apps/1xnzDCSiQNmHP5khtgN28Q）

------

## 13. Zoom Translated Captions

**用途：** Zoom 会议内置翻译字幕，适合备份。

- Zoom 官方说明：Translated captions（https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060844）
- Zoom 官方说明：启用 automated captions 和 translated captions（https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0059081）
- Zoom 博客：Translated Captions 介绍（https://www.zoom.com/en/blog/translated-captions/）

------

## 14. Microsoft Teams Live Captions / Translated Captions

**用途：** Teams 会议内置实时字幕和翻译字幕，适合 Teams 场景备份。

- Microsoft 官方说明：Use live captions in Microsoft Teams meetings（https://support.microsoft.com/en-us/office/use-live-captions-in-microsoft-teams-meetings-4be2d304-f675-4b57-8347-cbd000a21260）
- Microsoft 官方说明：Use live captions in a live event in Microsoft Teams（https://support.microsoft.com/en-us/office/use-live-captions-in-a-live-event-in-microsoft-teams-1d6778d4-6c65-4189-ab13-e2d77beb9e2a）

------

## 15. Google Translate

**用途：** 临时语音翻译、短句救急。

- Google Translate 产品页（https://translate.google.com/about/）
- Google 官方帮助：Translate by speech on computer（https://support.google.com/translate/answer/6142468?co=GENIE.Platform%3DDesktop&hl=en）

------

## 16. Microsoft Translator

**用途：** 手机端多人对话、语音翻译、临时备份。

- Microsoft Translator 官网（https://www.microsoft.com/en-us/translator/）
- Microsoft Translator Apps 下载页（https://www.microsoft.com/en-us/translator/apps/）
- App Store：Microsoft Translator（https://apps.apple.com/us/app/microsoft-translator/id1018949559）

------

# 二、AI 翻译耳机 / 眼镜类出处 URL

## 1. Timekettle W4 Pro AI Interpreter Earbuds

**用途：** 商务一对一、嘉宾沟通、会后交流，不建议作为讲座同传主力。

- Timekettle W4 Pro 官方页面（https://www.timekettle.co/products/w4-pro-ai-interpreter-earbuds-2026）
- SoundGuys 2026 翻译耳机推荐榜，提到 W4 Pro 作为最佳整体翻译耳机之一（https://www.soundguys.com/best-translation-earbuds-2-152438/）

------

## 2. Timekettle WT2 Edge

**用途：** 双人各戴一只耳机的一对一互译。

- Timekettle WT2 Edge 官方页面（https://www.timekettle.co/products/wt2-edge-online-voice-language-translator-earbuds）
- Walmart 商品页示例（https://www.walmart.com/ip/Timekettle-WT2-Edge-Real-Time-Translator-Earbuds-AI-Two-Way-Simultaneous-Language-Earbuds-40-Languages-93-Accent-Bundle-Accessories/20091254661）

------

## 3. Timekettle M3

**用途：** 入门级翻译耳机，也可当普通蓝牙耳机。

- Timekettle M3 官方页面（https://www.timekettle.co/products/m3-travel-translator-earbuds）

------

## 4. Timekettle X1 AI Interpreter Hub

**用途：** 多人会议、小型圆桌交流，比普通耳机更偏会议翻译硬件。

- Timekettle X1 官方页面（https://www.timekettle.co/products/x1-ai-interpreter-hub）

------

## 5. iFLYTEK AI Translation Earbuds

**用途：** 一对一实时翻译，适合外宾接待、商务沟通。

- iFLYTEK AI Translation Earbuds 官方页面（https://www.iflytek.com/en/products/ai-wearables/ai-translation-earbuds.html）

------

## 6. Even Realities G1 / G2 智能眼镜

**用途：** 眼前字幕、AI 提示、轻量显示，不建议单独作为正式讲座同传主力。

- Even Realities G1 官方页面（https://www.evenrealities.com/g1）
- Engadget 对 Even Realities G1 的评测（https://www.engadget.com/wearables/even-realities-g1-review-limited-but-effective-smart-glasses-140059586.html）
- Wired 对 Even Realities G1 的评测（https://www.wired.com/review/review-even-realities-g1-smart-glasses）

------

# 三、录音器 / 拾音设备 / 可穿戴记录设备出处 URL

## 1. PLAUD NotePin

**用途：** 可穿戴 AI 记录器，适合会后复盘、会议记录、备份录音。

- PLAUD NotePin 官方页面（https://www.plaud.ai/products/notepin）
- PLAUD 官网（https://www.plaud.ai/）

------

## 2. PLAUD Note

**用途：** 卡片式 AI 录音器，适合会议、电话、讲座录音转写和总结。

- PLAUD Note 官方页面（https://www.plaud.ai/products/plaud-note）
- Walmart 商品页示例（https://www.walmart.com/ip/PLAUD-NOTE-AI-Voice-Recorder-App-Control-Transcribe-Summarize-Empowered-ChatGPT-Support-57-Languages-64GB-Memory-Audio-Recorder-Lectures-Meetings-Cal/6610220534）

------

## 3. PLAUD Note Pro

**用途：** 更偏大型会议、长时间记录、会后总结。

- PLAUD Note Pro 官方页面（https://www.plaud.ai/products/plaud-note-pro）

------

## 4. DJI Mic 2

**用途：** 无线拾音，把讲者声音更清晰地送进电脑或录音系统。

- DJI Mic 2 官方页面（https://www.dji.com/mic-2）
- Micro Center 商品页示例（https://www.microcenter.com/product/675887/Mic_2_2-Person_Wireless_Lavalier_Microphone_System-Recorder_-_1_Transmitters_1_Receiver;_Noise_Cancelling;_48kHz_32-bit_Float_Internal_Recording;_820_）

------

## 5. RØDE Wireless Micro

**用途：** 手机直连无线麦克风，适合移动录音、采访、现场拾音。

- RØDE Wireless Micro 官方页面（https://rode.com/en-us/products/wireless-micro）

------

## 6. RØDE Wireless GO 系列

**用途：** 更成熟的无线麦克风系统，适合视频、采访、现场收音。

- RØDE Wireless GO II 官方页面（https://rode.com/en-us/microphones/wireless/wirelessgoii）
- RØDE Wireless PRO 官方页面（https://rode.com/en-us/microphones/wireless/wirelesspro）

------

## 7. iFLYTEK AI Recorder S6

**用途：** 中文会议、录音转写、会后整理。

- iFLYTEK AI Recorder S6 官方商店页面（https://store.iflytek.com/products/iflytek-ai-recorder-s6）

------

# 四、关于 Whisper / 口音鲁棒性的出处 URL

## OpenAI Whisper

**用途：** 支撑 Buzz、Speech-Translate、WhisperLive 等开源/本地转写方案的技术基础之一。

- OpenAI Whisper 发布介绍，提到多语言、多任务训练，以及对口音、背景噪声、专业术语等鲁棒性提升（https://openai.com/index/whisper/）
- Whisper GitHub 项目（https://github.com/openai/whisper）

------

# 五、带出处的小白软硬一体方案

## 方案 1：个人译员电脑辅助方案，最推荐

**适合：** 你坐在电脑前做同传，看屏幕辅助。

**配置：**

- 主力软件：JotMe（https://www.jotme.io/）或 Akkadu（https://www.akkadu.ai/）
- 中文备份：讯飞同传（https://tongchuan.iflyrec.com/）
- 系统兜底：Windows Live Captions（https://support.microsoft.com/en-us/windows/use-live-captions-to-better-understand-audio-b52da59c-14b8-4031-aeeb-f6a47e6055df）
- 会后复盘：Buzz（https://buzzcaptions.com/）或 PLAUD NotePin（https://www.plaud.ai/products/notepin）
- 耳机：优先用有线监听耳机，减少蓝牙延迟。
- 麦克风：如果是线下场景，可用 DJI Mic 2（https://www.dji.com/mic-2）或 RØDE Wireless Micro（https://rode.com/en-us/products/wireless-micro）

**结论：**
这是最稳、最容易上手、最适合小白的组合。

------

## 方案 2：正式线下讲座方案

**适合：** 讲座正式、讲者在台上、有音响系统。

**配置：**

- 主力平台：KUDO（https://kudo.ai/）或 Wordly（https://www.wordly.ai/）
- 个人备份字幕：JotMe（https://www.jotme.io/）或 Akkadu（https://www.akkadu.ai/）
- 中文备份：讯飞同传（https://tongchuan.iflyrec.com/）
- 音频输入：从会场调音台取一路输出，接入电脑。
- 备用拾音：DJI Mic 2（https://www.dji.com/mic-2）或 RØDE Wireless Micro（https://rode.com/en-us/products/wireless-micro）
- 会后记录：PLAUD Note Pro（https://www.plaud.ai/products/plaud-note-pro）或讯飞听见（https://www.iflyrec.com/）

**结论：**
正式讲座里，最重要的是**拿到干净音频源**。如果能从调音台拿到讲者麦克风信号，效果通常比电脑麦克风听现场音箱好得多。

------

## 方案 3：低预算体验方案

**适合：** 先试水，不马上投入很多钱。

**配置：**

- 电脑自带麦克风或普通耳机麦克风。
- 免费/免费额度软件：
  - Windows Live Captions（https://support.microsoft.com/en-us/windows/use-live-captions-to-better-understand-audio-b52da59c-14b8-4031-aeeb-f6a47e6055df）
  - 讯飞同传个人版（https://apps.microsoft.com/detail/xpdcs234mjxzfw?gl=CN&hl=zh-CN）
  - Buzz（https://buzzcaptions.com/）
  - Google Translate（https://translate.google.com/about/）
  - Microsoft Translator（https://www.microsoft.com/en-us/translator/）

**结论：**
适合练习和体验，不建议正式讲座只靠这一套。

------

## 方案 4：AI 眼镜字幕方案

**适合：** 你想把字幕显示在眼前，减少低头看屏幕。

**配置：**

- Even Realities G1 / G2（https://www.evenrealities.com/g1）
- 电脑端主力字幕：JotMe（https://www.jotme.io/）或 Akkadu（https://www.akkadu.ai/）
- 中文备份：讯飞同传（https://tongchuan.iflyrec.com/）

**参考评测：**

- Engadget 评测 Even Realities G1（https://www.engadget.com/wearables/even-realities-g1-review-limited-but-effective-smart-glasses-140059586.html）
- Wired 评测 Even Realities G1（https://www.wired.com/review/review-even-realities-g1-smart-glasses）

**结论：**
AI 眼镜适合做显示辅助，不建议单独作为同传主系统。

------

## 方案 5：AI 翻译耳机方案

**适合：** 一对一沟通、嘉宾接待、会后问答。

**配置：**

- Timekettle W4 Pro（https://www.timekettle.co/products/w4-pro-ai-interpreter-earbuds-2026）
- Timekettle WT2 Edge（https://www.timekettle.co/products/wt2-edge-online-voice-language-translator-earbuds）
- Timekettle M3（https://www.timekettle.co/products/m3-travel-translator-earbuds）
- iFLYTEK AI Translation Earbuds（https://www.iflytek.com/en/products/ai-wearables/ai-translation-earbuds.html）
- Microsoft Translator 作为手机备份（https://www.microsoft.com/en-us/translator/apps/）

**参考评测：**

- SoundGuys 翻译耳机推荐榜（https://www.soundguys.com/best-translation-earbuds-2-152438/）

**结论：**
翻译耳机适合近距离交流，不适合作为台下听讲座的主力同传工具。原因是讲者通常不会戴你的耳机，远距离拾音也不稳定。

------

# 六、带出处的小白试用路线

## 第 1 步：先试软件

按顺序试：

1. JotMe（https://www.jotme.io/）
2. Akkadu（https://www.akkadu.ai/）
3. 讯飞同传（https://tongchuan.iflyrec.com/）
4. Windows Live Captions（https://support.microsoft.com/en-us/windows/use-live-captions-to-better-understand-audio-b52da59c-14b8-4031-aeeb-f6a47e6055df）
5. Buzz（https://buzzcaptions.com/）

**测试方法：**

- 播放一段英文重口音演讲。
- 看英文字幕几秒出现。
- 看中文翻译几秒出现。
- 记录人名、数字、专业术语是否准确。

------

## 第 2 步：再试录音和拾音硬件

推荐顺序：

1. PLAUD NotePin（https://www.plaud.ai/products/notepin）
2. PLAUD Note（https://www.plaud.ai/products/plaud-note）
3. DJI Mic 2（https://www.dji.com/mic-2）
4. RØDE Wireless Micro（https://rode.com/en-us/products/wireless-micro）
5. iFLYTEK AI Recorder S6（https://store.iflytek.com/products/iflytek-ai-recorder-s6）

**测试方法：**

- 把设备放在不同位置：
  - 讲者旁边；
  - 音箱旁边；
  - 你自己身上；
  - 会议桌中央。
- 比较转写准确率。
- 看是否能导出文字稿。

------

## 第 3 步：再试 AI 翻译耳机

推荐顺序：

1. Timekettle W4 Pro（https://www.timekettle.co/products/w4-pro-ai-interpreter-earbuds-2026）
2. Timekettle WT2 Edge（https://www.timekettle.co/products/wt2-edge-online-voice-language-translator-earbuds）
3. Timekettle M3（https://www.timekettle.co/products/m3-travel-translator-earbuds）
4. iFLYTEK AI Translation Earbuds（https://www.iflytek.com/en/products/ai-wearables/ai-translation-earbuds.html）

**测试方法：**

- 先测一对一交流。
- 再测“你一个人戴耳机听外放讲座”。
- 如果一对一效果好、讲座外放效果差，说明它适合嘉宾接待，不适合讲座主力。

------

## 第 4 步：最后再试 AI 眼镜

推荐：

- Even Realities G1 / G2（https://www.evenrealities.com/g1）

**参考评测：**

- Engadget（https://www.engadget.com/wearables/even-realities-g1-review-limited-but-effective-smart-glasses-140059586.html）
- Wired（https://www.wired.com/review/review-even-realities-g1-smart-glasses）

**测试方法：**

- 看眼镜里字幕是否清晰。
- 看是否能长时间佩戴。
- 比较它和电脑端 JotMe/Akkadu 的字幕延迟。
- 确认它能否同时显示原文和译文。

------

# 七、最终带出处推荐

## 个人最稳组合

**JotMe（https://www.jotme.io/）或 Akkadu（https://www.akkadu.ai/）

- 讯飞同传（https://tongchuan.iflyrec.com/）
- Windows Live Captions（https://support.microsoft.com/en-us/windows/use-live-captions-to-better-understand-audio-b52da59c-14b8-4031-aeeb-f6a47e6055df）
- PLAUD NotePin（https://www.plaud.ai/products/notepin）
- 有线耳机。**

------

## 正式讲座最稳组合

**KUDO（https://kudo.ai/）或 Wordly（https://www.wordly.ai/）

- 会场调音台音频输入
- JotMe（https://www.jotme.io/）或 Akkadu（https://www.akkadu.ai/）
- 讯飞同传（https://tongchuan.iflyrec.com/）
- DJI Mic 2（https://www.dji.com/mic-2）或 RØDE Wireless Micro（https://rode.com/en-us/products/wireless-micro）
- PLAUD Note Pro（https://www.plaud.ai/products/plaud-note-pro）。**

------

## 一对一外宾沟通组合

**Timekettle W4 Pro（https://www.timekettle.co/products/w4-pro-ai-interpreter-earbuds-2026）
或 iFLYTEK AI Translation Earbuds（https://www.iflytek.com/en/products/ai-wearables/ai-translation-earbuds.html）

- Microsoft Translator（https://www.microsoft.com/en-us/translator/apps/）
- Google Translate（https://translate.google.com/about/）。**

------

## 眼前字幕体验组合

**Even Realities G1/G2（https://www.evenrealities.com/g1）

- JotMe（https://www.jotme.io/）或 Akkadu（https://www.akkadu.ai/）
- 讯飞同传（https://tongchuan.iflyrec.com/）。**

------

我的最终建议仍然是：

**先别急着买 AI 耳机或 AI 眼镜。先把 JotMe/Akkadu + 讯飞同传 + 清晰音频输入 + 有线耳机这套跑通。**
当这套流程稳定之后，再根据你的真实痛点决定是否加 PLAUD、DJI/RØDE 麦克风、Timekettle 翻译耳机或 Even Realities 智能眼镜。

---

## 附录使用说明

### 这些素材的价值

1. **追溯本书硬件篇内容来源**:让读者了解每个推荐的依据
2. **保留完整调研**:不在本书章节中删减的细节也能查到
3. **二次研究参考**:读者可以基于这些素材进一步研究
4. **对比验证**:验证本书内容的准确性

### 素材的局限性

⚠️ **重要提示**:

- 这些素材**反映创作时的状况**
- 硬件功能、价格、可用性可能随时间变化
- 部分链接可能失效
- 建议结合本书正文章节阅读

### 持续更新

如果你发现:
- 链接失效
- 信息过时
- 有更新的内容

加微信 15600871059,加入【专业译员工具社群】,共同维护这份资料的准确性。

---

> 💬 加微信 15600871059,加入【专业译员工具社群】,享每月软硬件评测、AI 同传企业培训、AI 工具选型咨询、共享术语表与配置文件、会员互测口音识别效果等福利。
