# 9.3 延迟过高问题

延迟过高(超过 5 秒)是同传软件的常见问题,直接影响使用体验。

## 症状

- 字幕比讲话延迟 5 秒以上
- 字幕跟不上节奏
- 字幕断断续续

## 原因分析

### 原因 1: 模型太大,硬件不够

- 用了 Whisper Large 但电脑性能差
- 显存/内存不足
- CPU 跑大模型

### 原因 2: 网络问题

- 网络速度慢
- 网络抖动
- 国际网络不稳

### 原因 3: 配置错误

- 没启用 GPU 加速
- 用了原版 Whisper(慢)
- 没用 Faster Whisper

### 原因 4: 系统资源紧张

- 其他程序吃 CPU
- 后台进程多
- 内存不足

## 解决方案

### 方案 1: 降低模型大小

#### MacWhisper / Buzz

切换到更小的模型:

```
原: Large v3 (3 GB)
↓
新: Large v3 Turbo (1.5 GB) - 推荐
↓
小: Medium (1.5 GB)
↓
最小: Small (500 MB)
```

精度略降,但延迟大幅改善。

### 方案 2: 启用硬件加速

#### NVIDIA GPU 用户

```
1. 安装 CUDA Toolkit
2. Buzz 设置中选 CUDA 后端
3. 速度提升 3-5 倍
```

#### Apple Silicon Mac

MacWhisper 自动使用 Metal 加速,无需配置。

#### Intel CPU

启用 OpenVINO 后端(部分工具支持)。

### 方案 3: 切换更快的后端

```
慢: OpenAI 原版 Whisper
中: Whisper.cpp(CPU)
快: Faster Whisper(推荐)
极快: TensorRT(高级)
```

### 方案 4: 检查网络

#### 测速

```
访问 https://www.speedtest.net
检查上传/下载速度
```

#### 切换网络

- Wi-Fi → 有线
- 5G 热点(移动)
- 关闭 VPN(可能慢)

### 方案 5: 关闭其他程序

释放系统资源:

- 关闭浏览器多余标签
- 关闭其他录音/视频软件
- 关闭后台下载
- 重启电脑

### 方案 6: 切换流畅模式

#### 讯飞同传

设置中选择"流畅模式":
- 牺牲一点准确率
- 延迟大幅改善

#### MacWhisper

调整 chunk size:
- 小 chunk: 延迟低,精度略低
- 大 chunk: 延迟高,精度高

## 常见配置错误

### 错误 1: CPU 跑 Large v3

```
现象: 极慢,延迟 10+ 秒
原因: Large v3 在 CPU 上几乎不可用
解决: 用 GPU 或换小模型
```

### 错误 2: 没装 CUDA 但选了 CUDA 后端

```
现象: 报错或回退到 CPU
解决: 安装 CUDA 或换 CPU 后端
```

### 错误 3: 同时跑多个 Whisper

```
现象: 互相抢资源,都慢
解决: 只跑一个工具
```

## 各工具的性能优化

### 讯飞同传

- 选"流畅模式"
- 减少术语过滤
- 检查国内网络

### MacWhisper

- M 系列芯片用 Large v3 Turbo
- Intel Mac 用 Small/Medium
- 启用 Metal 加速

### Buzz

- 选 Faster Whisper 后端
- 启用 CUDA(NVIDIA GPU)
- 配置 large-v3-turbo

### JotMe

- 检查国际网络
- 不要跑多个会议
- 选轻量模型(如有选项)

## 延迟基准

不同配置的预期延迟:

| 配置 | 预期延迟 |
|------|----------|
| RTX 4090 + Faster Whisper Large v3 | < 1 秒 |
| M2 Pro + MacWhisper Large v3 Turbo | 1-2 秒 |
| RTX 3060 + Faster Whisper Medium | 1-2 秒 |
| M1 + MacWhisper Small | 2-3 秒 |
| 普通 PC + CPU + Small | 3-5 秒 |
| 普通 PC + CPU + Large | 不可用(10+ 秒)|

## 本节小结

- ✅ 延迟高优先检查模型大小和硬件
- ✅ 启用 GPU 加速可大幅改善
- ✅ 用 Faster Whisper 而不是原版
- ✅ 关闭其他程序释放资源
- ⚠️ 普通 CPU 不要硬跑 Large 模型

## 下一步

[9.4 翻译质量不佳](./section-04.md)

---

> 💬 加微信 15600871059,加入【专业译员工具社群】,享每月软硬件评测、AI 同传企业培训、AI 工具选型咨询、共享术语表与配置文件、会员互测口音识别效果等福利。