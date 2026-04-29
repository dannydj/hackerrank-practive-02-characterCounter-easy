import { useEffect, useState, type ChangeEvent } from 'react'

export type CharacterCounterProps = {
  /** Visible label for the textarea */
  label: string
  /** Maximum allowed characters */
  maxLength: number
  /** Initial value (uncontrolled by parent). Defaults to "" */
  initialValue?: string
  /** Optional callback fired when the user clicks Clear */
  onClear?: () => void
}

/**
 * CharacterCounter
 *
 * A small accessible textarea that shows how many characters have been typed
 * relative to a maximum length.
 *
 * Requirements (see tests):
 * 1. Render a textarea associated with the given `label` (use htmlFor / id).
 * 2. The textarea must be controlled by component state (initial value = `initialValue ?? ""`).
 * 3. Render a counter element with `data-testid="counter"` whose text follows
 *    the format: `${used}/${maxLength}` (e.g. "12/100").
 * 4. The counter element must expose its updates to assistive tech via
 *    `aria-live="polite"`.
 * 5. When the remaining characters are <= 10% of maxLength (and value is not yet over),
 *    add the CSS class `counter--warning` to the counter.
 * 6. When the user has typed strictly MORE than `maxLength` characters,
 *    add the CSS class `counter--error` to the counter (and remove the warning class).
 * 7. Render a button with text "Clear" that resets the textarea to "" and calls
 *    `onClear` when provided. The Clear button must be disabled when the value is empty.
 * 8. Render a button with text "Submit". The Submit button must be disabled when
 *    the textarea is empty OR when the value is over the limit.
 *
 * NOTE: Do NOT add a native `maxLength` attribute. The component must allow the
 * user to type past the limit so the error state is reachable.
 */
export default function CharacterCounter(_props: CharacterCounterProps) {
  // TODO: hold the textarea value in state, initialized from props.initialValue
  // TODO: compute `used`, `remaining`, `isOver`, and `isWarning` as derived values
  // TODO: handle textarea changes (controlled component)
  // TODO: handle Clear button click (reset value + call onClear)
  // TODO: render label + textarea, counter, Clear button, Submit button
  // TODO: apply correct counter class based on warning / error state
  // TODO: associate label and textarea via htmlFor + id
  // TODO: make the counter announce updates with aria-live="polite"

  const { initialValue, maxLength, onClear, label } = _props
  const [text, setText] = useState(initialValue ?? '')
  const [disabled, setDisabled] = useState(true)
  const [clearDisabled, setClearDisable] = useState(true)
  const [counterClass, setCounterClass] = useState('')
  const textLength = text.length
  const remainingChars = maxLength - maxLength * 0.1

  useEffect(() => {
    if (textLength === 0) {
      setDisabled(true)
      setClearDisable(true)
    }

    if (textLength > 0) {
      setDisabled(false)
      setClearDisable(false)
    }

    if (textLength > maxLength) {
      setCounterClass('counter--error')
      setDisabled(true)
      return
    }

    if (textLength >= remainingChars) {
      setCounterClass('counter--warning')
      return
    }

    setCounterClass("")
  }, [text])

  const handleClear = () => {
    setText('')
    onClear && onClear()
  }

  // Placeholder so the file compiles. Replace with the real implementation.
  void ((_e: ChangeEvent<HTMLTextAreaElement>) => undefined)
  return (
    <div>
      <label htmlFor="TEXTAREA">{label}</label>
      <textarea
        id="TEXTAREA"
        aria-label='Bio'
        value={text}
        onChange={value => {
          setText(value.target.value)
        }}
      />
      <p data-testid='counter' aria-live='polite' className={counterClass}>
        {text.length}/{maxLength}
      </p>
      <button role='button' disabled={disabled}>
        Submit
      </button>
      <button role='button' disabled={clearDisabled} onClick={handleClear}>
        Clear
      </button>
    </div>
  )
}
