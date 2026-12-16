import Mailgen from "mailgen";
import { Resend } from "resend";

const sendEmail = async (options) => {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is missing in environment variables");
  }

  const resend = new Resend(apiKey);
  const mailGenerator = new Mailgen({
    theme: "default",
    product: {
      name: "Shillong University Backend",
      link: "https://github.com/Rohan-Korake/shillong-university-backend",
    },
  });

  const emailTextual = mailGenerator.generatePlaintext(options.mailGenContent);
  const emailHtml = mailGenerator.generate(options.mailGenContent);

  try {
    const { data, error } = await resend.emails.send({
      from:
        process.env.RESEND_FROM_EMAIL?.trim() ||
        "Shillong University <onboarding@resend.dev>",
      to: options.email,
      subject: options.subject,
      text: emailTextual,
      html: emailHtml,
    });

    if (error) {
      console.error("Resend API error:", error);
      throw new Error(error.message || "Resend rejected the email");
    }

    return data;
  } catch (error) {
    throw new Error(`Failed to send email: ${error.message}`);
  }
};

// generate email verification template
const emailVerificationMailContent = (username, verificationUrl) => {
  return {
    body: {
      name: username,
      intro:
        "Welcome! Please verify your email address to activate your account.",
      action: {
        instruction: "Click the button below to verify your email address.",
        button: {
          color: "#2563EB",
          text: "Verify Email",
          link: verificationUrl,
        },
      },
      outro:
        "If you did not create this account, you can safely ignore this email.",
    },
  };
};

// generate Reset password template
const forgotPasswordMailContent = (username, forgotPasswordUrl) => {
  return {
    body: {
      name: username,
      intro: "We received a request to reset the password for your account.",
      action: {
        instruction: "Click the button below to create a new password.",
        button: {
          color: "#2563EB",
          text: "Reset Password",
          link: forgotPasswordUrl,
        },
      },
      outro:
        "If you did not request a password reset, you can safely ignore this email. This link will expire shortly for security reasons.",
    },
  };
};

export { emailVerificationMailContent, forgotPasswordMailContent, sendEmail };
