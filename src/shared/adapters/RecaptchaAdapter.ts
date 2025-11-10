import { env } from "../../main/config/env";

const RECAPTCHA_MIN_SCORE = 0.5;
const RECAPTCHA_ENABLED = true;

export type VerifyRecaptchaResponse = {
  success: boolean;
  score?: number;
  error?: string;
};

type GoogleRecaptchaResponse = {
  success: boolean;
  score?: number;
  action?: string;
  challenge_ts?: string;
  hostname?: string;
  "error-codes"?: string[];
};

export async function verifyRecaptcha(
  token: string,
  action?: string
): Promise<VerifyRecaptchaResponse> {
  if (!RECAPTCHA_ENABLED) {
    return { success: true, score: 1 };
  }

  if (!env.SECRET_KEY_RECAPTCHA) {
    return {
      success: false,
      error: "RECAPTCHA_SECRET_KEY not configured",
    };
  }

  try {
    const params = new URLSearchParams();
    params.append("secret", env.SECRET_KEY_RECAPTCHA);
    params.append("response", token);

    const response = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        body: params,
      }
    );

    if (!response.ok) {
      return {
        success: false,
        error: `Google reCAPTCHA API error: ${response.status}`,
      };
    }

    const data = (await response.json()) as GoogleRecaptchaResponse;

    if (!data.success) {
      const errorCodes = (data["error-codes"] || []).join(", ");
      return {
        success: false,
        error: `reCAPTCHA validation failed: ${errorCodes}`,
      };
    }

    const score = data.score ?? 0;

    if (action && data.action !== action) {
      return {
        success: false,
        score,
        error: `Action mismatch: expected '${action}', got '${data.action}'`,
      };
    }

    if (score < RECAPTCHA_MIN_SCORE) {
      return {
        success: false,
        score,
        error: `Score too low: ${score} < ${RECAPTCHA_MIN_SCORE}`,
      };
    }

    return { success: true, score };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return {
      success: false,
      error: `reCAPTCHA verification error: ${message}`,
    };
  }
}
