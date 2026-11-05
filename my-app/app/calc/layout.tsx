import ContextualAiAssistant from "../clientComponent/contextualAiAssistant";

export default function CalculatorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
      <ContextualAiAssistant
        initialQuestion="How it work?"
        attachmentType="page"
        pageTitle="Electronics calculator"
      />
    </>
  );
}
