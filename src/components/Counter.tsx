import { createSignal } from "solid-js";

export default function Counter() {
  const [count, setCount] = createSignal(0);
  const [step, setStep] = createSignal(1);

  return (
    <>
      <button
        class="increment"
        type="button"
        onClick={() => setCount((atual) => atual + step())}
      >
        Clicks: {count()}
      </button>
      <label>
        Step
        <input
          type="number"
          min="1"
          value={step()}
          onInput={(e) => setStep(e.currentTarget.valueAsNumber || 1)}
        />
      </label>
      <p>O próximo clique soma {step()}.</p>
    </>
  );
}
