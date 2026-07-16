# AI 敌蜜契合度测试 Skill

> DeepSeek 毒舌理工男？Qwen 管家上身？GLM 脑洞太大？来测测谁是最懂你的 AI，谁又是你的天生敌蜜。

12 轮对话偏好选择，给出 DeepSeek、Qwen、GLM、豆包、Gemini、Claude、GPT、Grok 的完整契合度，并解锁你的 AI 人格。

## 你会得到什么

- 8 家主流模型的匹配率（非能力排名）
- 你的 AI 人格与一句话开场白
- 「最佳拍档」和「头号敌蜜」
- Top 3 合拍模型、Bottom 3 敌蜜模型及相处攻略
- 8 维对话雷达：结论、结构、共情、挑战、技术、脑洞、谨慎、松弛
- 可分享的单页结果模板

## 安装

```bash
git clone https://github.com/nexu-io/sbti-skill <你的 agent skills 目录>
```

这是纯提示词 Skill，不需要安装依赖。

## 开始测试

对你的 Agent 说：

```text
测测我和哪个 AI 最合拍
```

或：

```text
我跟哪家模型最不和？
```

Agent 会逐题完成 12 轮对话，最后呈现完整结果。题库见 [references/questions.md](references/questions.md)，风格原型与匹配向量见 [references/models.md](references/models.md)。

## 计分方式

12 题聚合为 8 个对话偏好维度。每个模型都有一个用于测试的 1–3 分风格向量；匹配率由用户向量与模型向量的距离换算而来：

```text
匹配率 = round((1 - 总距离 / 16) × 100)
```

模型画像是为测试体验设计的娱乐化沟通原型，不是对实际模型能力、产品人格或官方立场的客观评价。

## 完整网页体验

直接用浏览器打开 [template.html](templates/sbti-result/template.html) 即可开始测试。页面无需后端和构建工具，包含：

- 聊天气泡式 12 轮答题
- 实时进度与选择反馈
- 8 家模型完整匹配榜
- 最佳拍档与头号敌蜜对决卡
- 8 维 SVG 雷达图
- 一键生成 1080 × 1440 PNG 敌蜜战报

## 目录

```text
SKILL.md                         # 测试执行流程
references/questions.md          # 12 轮题库与维度计算
references/models.md             # 8 个模型原型、向量和相处建议
templates/sbti-result/           # 完整交互测试与结果页
```

## 免责声明

本项目仅供娱乐。模型名称仅用于指代测试中的沟通风格原型，不代表任何实际模型的固定表现，也不构成购买、选型或能力评价建议。

## License

MIT
