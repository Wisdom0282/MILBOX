import { useState } from "react";
import { Header } from "@/components/milbox/Header";
import { VerifyInput } from "@/components/milbox/VerifyInput";
import { ScanningState } from "@/components/milbox/ScanningState";
import { VerdictDashboard } from "@/components/milbox/VerdictDashboard";
import { verifyClaim, type VerificationResult } from "@/lib/milbox-data";

type Stage = "input" | "scanning" | "result";

const Index = () => {
  const [stage, setStage] = useState<Stage>("input");
  const [input, setInput] = useState("");
  const [result, setResult] = useState<VerificationResult | null>(null);

  const handleScan = (text: string) => {
    setInput(text);
    setStage("scanning");
  };

  const handleScanComplete = () => {
    setResult(verifyClaim(input));
    setStage("result");
  };

  const handleReset = () => {
    setStage("input");
    setResult(null);
    setInput("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pb-16">
        {stage === "input" && <VerifyInput onScan={handleScan} />}
        {stage === "scanning" && <ScanningState onComplete={handleScanComplete} />}
        {stage === "result" && result && (
          <VerdictDashboard result={result} originalInput={input} onReset={handleReset} />
        )}
      </main>
    </div>
  );
};

export default Index;
