# Agent Rules
> Next.js + TypeScript

---

## 🧠 AI Behavior Rules

- Always respond in the **same language** as the user's instruction
- When generating code, think step-by-step before writing
- Prefer **small, focused changes** over large rewrites
- Never delete existing code unless explicitly asked
- Ask for clarification before making architectural decisions
- When unsure, generate **two options** and explain the tradeoff

---

## ⚛️ React Rules

- Use **functional components only** — no class components
- One component per file
- Component filenames use **PascalCase**: `UserCard.tsx`
- Keep components **small and single-responsibility**
- Extract repeated JSX into subcomponents immediately
- Use `React.FC<Props>` or explicit return types
- Avoid `useEffect` for derived state — compute it inline or use `useMemo`
- Co-locate component styles, types, and tests next to the component file

```
/components
  /UserCard
    UserCard.tsx
    UserCard.types.ts
    UserCard.test.tsx
    index.ts          ← re-export here
```

---

## 🔷 TypeScript Rules

- **No `any`** — use `unknown` and narrow it
- Define all props as explicit interfaces, not inline types
- Use `type` for unions/primitives, `interface` for object shapes
- Export types from a central `types/` folder when shared across files
- Use `satisfies` operator to validate object literals without widening
- Prefer `readonly` on arrays and object props that shouldn't mutate
- Always type API responses — never trust raw fetch data

```ts
// ✅ Good
interface ApiResponse<T> {
  data: T;
  error: string | null;
  status: number;
}

// ❌ Bad
const res = await fetch(...);
const data = res.json(); // untyped
```

---

## 🤖 AI Integration Rules

- Store API keys in `.env.local` — never hardcode, never commit
- Always wrap AI calls in **try/catch** with user-facing error states
- Show a **loading state** whenever an AI call is in-flight
- Debounce user inputs before triggering AI calls (min 300ms)
- Define a strict type for every AI response shape
- Stream responses when UX benefits from it (use `ReadableStream`)
- Log AI errors to console in dev, suppress in production
- Cache repeated identical prompts where appropriate

```ts
// ✅ AI call pattern
async function callAI(prompt: string): Promise<AiResult> {
  try {
    setLoading(true);
    const res = await fetch('/api/ai', {
      method: 'POST',
      body: JSON.stringify({ prompt }),
    });
    if (!res.ok) throw new Error(res.statusText);
    return await res.json() as AiResult;
  } catch (err) {
    setError('AI request failed. Please try again.');
    throw err;
  } finally {
    setLoading(false);
  }
}
```

---

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
├── features/         # Feature-based modules (auth, chat, etc.)
├── hooks/            # Custom React hooks
├── lib/              # Third-party wrappers (openai.ts, etc.)
├── pages/ or app/    # Route-level components
├── types/            # Shared TypeScript types
├── utils/            # Pure utility functions
└── constants/        # App-wide constants
```

---

## 🪝 Hooks Rules

- Prefix all custom hooks with `use`: `useAiChat`, `useDebounce`
- Each hook has **one clear responsibility**
- Return a consistent shape: `{ data, loading, error, refetch }`
- Never call hooks conditionally
- Extract all business logic out of components into hooks

---

## 🎨 Styling Rules

- Use **Tailwind CSS** utility classes as primary styling method
- Avoid inline `style={{}}` except for dynamic values Tailwind can't handle
- Use `cn()` (clsx + tailwind-merge) for conditional class merging
- Define design tokens in `tailwind.config.ts` — no magic color strings
- Dark mode via Tailwind's `dark:` prefix + `class` strategy

```ts
// Install: clsx + tailwind-merge
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

---

## 🧪 Testing Rules

- Write tests for **custom hooks** and **utility functions** first
- Component tests focus on **user behavior**, not implementation
- Use `@testing-library/react` — avoid testing internal state
- Mock AI/API calls in tests — never hit real endpoints
- Name test files `*.test.tsx` or `*.spec.tsx`

---

## 🔒 Security Rules

- Sanitize all user inputs before passing to AI prompts
- Never expose raw AI responses directly to `dangerouslySetInnerHTML`
- Rate-limit AI endpoints on the server side
- Validate AI output before rendering or storing it
- Use `zod` to parse and validate all external data

```ts
import { z } from 'zod';

const AiResponseSchema = z.object({
  text: z.string(),
  confidence: z.number().min(0).max(1),
});

const parsed = AiResponseSchema.safeParse(rawData);
if (!parsed.success) throw new Error('Invalid AI response shape');
```

---

## ⚡ Performance Rules

- Lazy load heavy AI-related components with `React.lazy`
- Memoize expensive computations with `useMemo`
- Stabilize callback references with `useCallback`
- Virtualize long AI-generated lists (use `@tanstack/virtual`)
- Avoid re-renders caused by object/array literals in JSX props

---

## 🚫 Hard Rules — Never Break

| Rule | Why |
|------|-----|
| No `any` types | Defeats TypeScript's purpose |
| No hardcoded API keys | Security risk |
| No unhandled AI errors | Breaks user experience |
| No console.log in production | Leaks info, pollutes output |
| No direct DOM manipulation | Breaks React's model |
| No side effects in render | Causes unpredictable bugs |

---

## ✅ Commit Checklist

Before every commit:
- [ ] TypeScript compiles with no errors (`tsc --noEmit`)
- [ ] No `any` or `// @ts-ignore` added
- [ ] AI calls have loading + error states
- [ ] No hardcoded secrets or API keys
- [ ] Component is under 150 lines (if not, split it)
- [ ] Lint passes (`eslint . --ext .ts,.tsx`)

---

*vibe coding sessions — Next.js + TypeScript*