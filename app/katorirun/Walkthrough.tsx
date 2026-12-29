"use client";

import { useState } from "react";

const dishes = [
  { name: "Dal makhani", price: 190 },
  { name: "Paneer tikka", price: 240 },
  { name: "Jeera rice", price: 130 },
];

const steps = [
  ["Customer", "Choose your dishes", "Send to the kitchen"],
  ["Kitchen", "Order received", "Mark ready for pickup"],
  ["Driver", "Ready for pickup", "Start delivery"],
  ["Driver", "Out for delivery", "Mark delivered"],
  ["Customer", "Order delivered", "Start again"],
];

export default function Walkthrough() {
  const [step, setStep] = useState(0);
  const [cart, setCart] = useState([1, 0, 1]);
  const total = dishes.reduce((sum, dish, index) => sum + dish.price * cart[index], 0);
  const [role, title, action] = steps[step];
  function reset() {
    setCart([1, 0, 1]);
    setStep(0);
  }
  function change(index: number, delta: number) {
    setCart(old => old.map((count, i) => i === index ? count + delta : count));
  }

  return (
    <section id="walkthrough" className="mx-auto w-full max-w-[390px] rounded-[32px] border-[5px] border-[#322119] bg-white p-5 shadow-[8px_10px_0_#eacfac] sm:p-7">
      <div className="flex items-center justify-between text-sm">
        <span className="font-bold text-[#a1380c]">Walkthrough · {step + 1} / 5</span>
        <button onClick={reset} className="min-h-10 underline">Reset</button>
      </div>
      <div className="my-3 flex gap-1" aria-hidden="true">
        {steps.map(([label], i) => <div key={label+i} className={`h-1.5 flex-1 rounded ${i <= step ? "bg-[#b7390c]" : "bg-[#f7e5d6]"}`} />)}
      </div>
      <div aria-live="polite" className="py-3">
        <p className="text-sm text-[#725749]">{role} view</p>
        <h2 className="font-display text-2xl font-bold">{title}</h2>
      </div>
      <ul className="min-h-48 divide-y divide-[#322119]/10">
        {dishes.map(({name, price}, i) => step > 0 && !cart[i] ? null : (
          <li key={name} className="flex min-h-16 items-center justify-between gap-2">
            <div><strong className="text-sm">{name}</strong><p className="text-sm text-[#725749]">₹{price}</p></div>
            {step === 0 ? (
              <div className="flex items-center rounded-xl bg-[#fff3ea] font-semibold">
                <button aria-label={`Remove ${name}`} className="size-10 disabled:opacity-30" disabled={!cart[i]} onClick={() => change(i,-1)}>−</button>
                <span className="w-5 text-center">{cart[i]}</span>
                <button aria-label={`Add ${name}`} className="size-10 disabled:opacity-30" disabled={cart[i] >= 9} onClick={() => change(i,1)}>+</button>
              </div>
            ) : <span>{cart[i]} × ₹{price}</span>}
          </li>
        ))}
      </ul>
      <p className="mb-5 flex justify-between border-t border-[#322119]/15 pt-4 font-bold">Sample total <span aria-live="polite">₹{total}</span></p>
      <button onClick={() => step === steps.length - 1 ? reset() : setStep(step + 1)} disabled={!total}
        className="min-h-12 w-full rounded-xl bg-[#ae350b] px-3 font-semibold text-white disabled:opacity-45">
        {action}
      </button>
    </section>
  );
}
