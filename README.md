# Exercise: Character Counter

## Context

You are working on a UI toolkit used across several product surfaces (comments, bios, support tickets). Designers want a small, reusable `CharacterCounter` textarea that helps users stay within length limits without silently truncating their input.

## Goal

Implement the `CharacterCounter` component in `src/components/CharacterCounter.tsx` so that all the tests in `src/components/CharacterCounter.test.tsx` pass.

You should not modify the test file.

## User Stories

- As a user, I can type into a labeled textarea and see how many characters I have used.
- As a user, I can see a warning when I am close to the limit.
- As a user, I can see a clear error state when I have gone over the limit.
- As a user, I can clear my input with a button.
- As a user, I cannot submit when my input is empty or over the limit.
- As a screen reader user, I hear counter updates announced politely.

## Acceptance Criteria

- [ ] The textarea is associated with the provided `label` (proper `htmlFor` / `id`).
- [ ] The textarea is a controlled component initialized from `initialValue` (default `""`).
- [ ] A counter element with `data-testid="counter"` shows `${used}/${maxLength}`.
- [ ] The counter has `aria-live="polite"`.
- [ ] When `remaining <= 10%` of `maxLength` (and not over), the counter has class `counter--warning`.
- [ ] When `used > maxLength`, the counter has class `counter--error` (and no warning class).
- [ ] The textarea does NOT use the native `maxLength` attribute (the user must be able to type past the limit).
- [ ] A `Clear` button resets the value to `""` and calls `onClear` if provided. Disabled when empty.
- [ ] A `Submit` button is disabled when empty OR over the limit.

## File Structure

```txt
src/
  components/
    CharacterCounter.tsx        # implement this
    CharacterCounter.test.tsx   # do not modify
  App.tsx
  main.tsx
  setupTests.ts
  styles.css
```

## Commands

```bash
npm install
npm test           # run tests in watch mode
npm run test:run   # run tests once
npm run dev        # run the app
```

## What I Should Implement

- [ ] State for the textarea value
- [ ] Derived `used`, `remaining`, `isOver`, `isWarning` values
- [ ] Controlled `onChange` handler
- [ ] Accessible label/textarea wiring
- [ ] Counter element with correct text, `aria-live`, and conditional class
- [ ] Clear button (with disabled state and `onClear` callback)
- [ ] Submit button (with disabled state)

## Evaluation Rubric

| Area | Positive Signal | Concern |
| --- | --- | --- |
| Problem Understanding | Reads the prompt and tests, asks about edge cases (empty, over limit, exactly at limit) | Jumps to code without reading tests |
| Algorithmic Approach | Identifies derived state (`used`, `remaining`, `isOver`, `isWarning`) | Stores everything in state |
| Coding Fluency | Comfortable with controlled components, `useState`, derived values | Reaches for `useEffect` to sync derived state |
| Communication | Narrates intent, names trade-offs (e.g. why no native `maxLength`) | Silent or hand-wavy |
| Edge Cases & Testing | Handles empty / boundary / over-limit cases | Misses warning vs error precedence |
| Frontend Architecture | Clean props, accessible markup, no leaked styles | Inline complexity, missing label association |
