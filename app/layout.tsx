import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "World Cup Prediction Survival Challenge",
  description: "A high-fidelity mock World Cup prediction survival campaign page.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Script id="ignore-extension-wallet-errors" strategy="beforeInteractive">
          {`
            window.addEventListener("error", function (event) {
              var source = String(event.filename || "");
              var message = String(event.message || "");
              var isWalletExtensionError =
                source.indexOf("chrome-extension://") === 0 &&
                (message.indexOf("ethereum") !== -1 ||
                 message.indexOf("unisat") !== -1 ||
                 message.indexOf("Cannot redefine property") !== -1);

              if (isWalletExtensionError) {
                event.preventDefault();
                event.stopImmediatePropagation();
              }
            }, true);
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
