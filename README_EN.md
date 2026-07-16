# AI Enemy-Bestie Compatibility Test

A 12-round conversation-preference test that matches you with eight AI communication-style archetypes: DeepSeek, Qwen, GLM, Doubao, Gemini, Claude, GPT, and Grok.

It reports every compatibility score, your AI persona, your best match, and your “enemy-bestie” (the style most likely to make you both roll your eyes).

The archetypes are designed for fun. They are not claims about model capability, product behavior, or official positions.

## Use

Ask your agent: `Which AI model am I most compatible with?`

Read [SKILL.md](SKILL.md) for the test flow, [references/questions.md](references/questions.md) for the question bank, and [references/models.md](references/models.md) for the scoring vectors.

## Formula

```text
compatibility = round((1 - total_distance / 16) × 100)
```

MIT License.
