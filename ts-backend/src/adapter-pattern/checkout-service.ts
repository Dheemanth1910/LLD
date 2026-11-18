interface PaymentProcessor {
  pay(amount: number): boolean;
}

export class CheckoutService {
  constructor(private processor: PaymentProcessor) {}
  checkout(amount: number): void {
    console.log(`Paying amount ${amount}`);
    const ok = this.processor.pay(amount);
    console.log(ok ? "Order confirmed" : "Payment failed");
  }
  setProcess(processor : PaymentProcessor) : void{
    this.processor = processor;
  }
}

class StripeSdk {
  charge(amountInPaise: number, currency: string): "succeeded" | "failed" {
    console.log(`Stripe: charging ${amountInPaise} ${currency}`);
    return "succeeded";
  }
}

class PayPalSdk {
  makePayment(payload: { total: string; currencyCode: string }): {
    ok: boolean;
  } {
    console.log(`PayPal: paying ${payload.total} ${payload.currencyCode}`);
    return { ok: true };
  }
}

export class StripeAdapter implements PaymentProcessor {
  private sdk: StripeSdk = new StripeSdk();
  pay(amount: number): boolean {
    const ok = this.sdk.charge(Math.round(amount * 100), "INR");
    if (ok === "succeeded") {
      return true;
    }
    return false;
  }
}

export class PayPalAdapter implements PaymentProcessor {
  private sdk: PayPalSdk = new PayPalSdk();
  pay(amount: number): boolean {
    const { ok } = this.sdk.makePayment({
      total: String(amount.toFixed(2)),
      currencyCode: "INR",
    });
    return ok;
  }
}
