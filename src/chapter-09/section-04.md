# 9.4 翻译质量不佳

翻译质量差的常见表现和解决方案。

## 症状

- 翻译生硬,不通顺
- 专业术语错误
- 数字、人名错误
- 文化习惯不符

## 原因和解决

### 问题 1: 翻译引擎不够强

#### 现象

```
原: We're looking at $2.5 million for the initial investment.
弱翻译: 我们正在寻找 250 万美元的初始投资。
强翻译: 我们考虑初始投资 250 万美元。
```

#### 解决: 升级翻译引擎

| 引擎 | 质量 | 推荐 |
|------|------|------|
| Google 翻译 | 中 | ❌ |
| 微软翻译 | 中 | ⚠️ 应急 |
| 有道翻译 | 中 | ⚠️ 应急 |
| **DeepL** | **高** | **✅** |
| **Claude** | **高** | **✅** |
| **GPT-4** | **高** | **✅** |
| **DeepSeek** | **高** | **✅** |

### 问题 2: 没有上下文

#### 现象

每句独立翻译,前后不连贯。

#### 解决

- 用支持上下文的翻译引擎(Claude/GPT)
- JotMe 的"上下文翻译"功能
- 批量翻译而非逐句

### 问题 3: 专业术语错误

#### 现象

```
原: Lambda function in AWS
弱翻译: AWS 中的 Lambda 函数(对的)
错翻译: AWS 中的兰姆达功能
```

#### 解决: 添加术语表

讯飞同传:
1. 效果优化 → 热词
2. 输入术语和正确翻译

沉浸式翻译:
1. 设置 → 术语表
2. 添加术语对

Buzz:
1. 翻译 API 中加 system prompt
2. 提示模型术语规范

### 问题 4: 数字错误

#### 现象

```
原: 2.5 million
错翻译: 25 万 / 250 千
正翻译: 250 万 / 2.5 百万
```

#### 解决

- 重要数字人工确认
- 使用更强的翻译引擎
- 避免完全依赖 AI

### 问题 5: 中式英语翻译

#### 现象

```
原: We have a long way to go.
中式翻译: 我们有一个长路要走。
自然翻译: 我们还有很长的路要走。
```

#### 解决

- 用 DeepL(自然度高)
- 用 Claude(理解地道表达)
- 不要用 Google 翻译

### 问题 6: MacWhisper 转写重复

#### 现象

字幕中同一句话出现多次。

#### 解决: 调整 VAD 阈值

```
Settings → Advanced → VAD Threshold
默认 0.5 → 调到 0.6 或 0.7
```

VAD = Voice Activity Detection
- 数值低: 容易把静音误判为语音(导致重复)
- 数值高: 严格(可能漏字)

### 问题 7: Whisper 中文输出

#### 问题

Whisper 原生不支持中文翻译,只能转写或翻译为英文。

#### 解决

- 用 MacWhisper Pro 配 API
- 用 Buzz 配 OpenAI 兼容 API
- 转写后用 Claude/DeepL 翻译

## 提升翻译质量的技巧

### 技巧 1: 使用术语表

提前导入术语:

```
JSON 格式术语表:
{
  "LLM": "大语言模型",
  "GPT": "GPT",
  "Sam Altman": "山姆·奥特曼",
  "Transformer": "Transformer架构",
  ...
}
```

### 技巧 2: 配置自定义 Prompt

如果用 Claude/GPT API:

```
System Prompt:
You are a professional translator specialized in 
[领域]. Please translate the following text from English 
to Simplified Chinese, preserving:
- Technical terms (use [术语1, 术语2] for these)
- Numbers and names exactly as is
- Natural Chinese expression
- Professional tone
```

### 技巧 3: 双引擎对比

重要场合用两个引擎对比:

```
讯飞翻译 vs DeepL 翻译
取意思更准确的那个
```

### 技巧 4: 后期人工校对

AI 翻译做初稿:
- 关键内容人工校对
- 重要数字反复确认
- 法律条款律师审核

### 技巧 5: 学习目标语言

工具是辅助,目标语言能力是基础:

- 练习听力
- 积累词汇
- 了解表达习惯

## 各场景的最佳翻译策略

### 学术场景

```
ASR: Whisper Large v3
翻译: Claude(理解学术)
术语: 自建学科术语库
```

### 商务场景

```
ASR: 讯飞同传
翻译: DeepL(专业)+ 人工校对
术语: 业务术语库
```

### 法律场景

```
ASR: Soniox(精度)
翻译: 人工 + DeepL
术语: 法律术语标准库
后审: 律师审核
```

### 医疗场景

```
ASR: Whisper Large v3
翻译: 专业医学翻译 API
术语: 医学术语库
后审: 医生审核
```

## 不同引擎的特点

### DeepL

- 强项: 自然度,文学翻译
- 弱项: 极偏门术语
- 适合: 商务、文学

### Claude

- 强项: 理解上下文,复杂表达
- 弱项: 速度略慢
- 适合: 学术、技术、商务

### GPT-4

- 强项: 综合能力
- 弱项: 价格高
- 适合: 关键场合

### DeepSeek

- 强项: 价格便宜,中文好
- 弱项: 略不及顶级
- 适合: 日常使用

### 讯飞翻译

- 强项: 中文表达地道
- 弱项: 长句处理一般
- 适合: 中英互译

## 本节小结

- ✅ 翻译质量主要取决于引擎选择
- ✅ DeepL/Claude/GPT-4 是顶级
- ✅ 术语表大幅提升专业领域质量
- ✅ 重要数字必须人工确认
- ⚠️ 不要用 Google 翻译做正式工作

## 下一步

[9.5 模型下载失败](./section-05.md)

---

> 💬 加微信 15600871059,加入【专业译员工具社群】,享每月软硬件评测、AI 同传企业培训、AI 工具选型咨询、共享术语表与配置文件、会员互测口音识别效果等福利。