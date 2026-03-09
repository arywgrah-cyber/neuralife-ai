interface PaymentParams {
  name: string;
  email: string;
  amount: number;
  mobile: string;
  description: string;
}

export async function createMayarPayment(params: PaymentParams) {
  const baseUrl = process.env.MAYAR_BASE_URL || "https://api.mayar.club/hl/v1";
  const apiKey = process.env.MAYAR_API_KEY;

  if (!apiKey) {
    throw new Error("MAYAR_API_KEY is not set");
  }

  const redirectUrl = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/payment/success`;

  const res = await fetch(`${baseUrl}/payment/create`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: params.name,
      email: params.email,
      amount: params.amount,
      mobile: params.mobile,
      description: params.description,
      redirectUrl,
    }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Mayar API error: ${res.status} - ${errorText}`);
  }

  return res.json();
}
