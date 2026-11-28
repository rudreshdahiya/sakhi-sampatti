// One Sarvam chat call. Run: node --env-file=.env scripts/sarvam-hello.mjs
import { SarvamAIClient } from "sarvamai";

const client = new SarvamAIClient({ apiSubscriptionKey: process.env.SARVAM_API_KEY });
const res = await client.chat.completions({
  model: "sarvam-105b-conversations",
  messages: [{ role: "user", content: "Say hello in Hindi in one short line." }],
  max_tokens: 150,
});
const c = res.choices[0];
console.log("reply:", c.message.content);
console.log("finish:", c.finish_reason, "| tokens:", res.usage?.total_tokens, "| reasoning:", res.usage?.completion_tokens_details?.reasoning_tokens);
