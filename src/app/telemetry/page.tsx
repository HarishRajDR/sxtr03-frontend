"use client";

import { useSearchParams } from "next/navigation";
import TelemetryContentCM from "../../components/Telemetry/telemetry-content-cm";
import TelemetryContentIM from "../../components/Telemetry/telemetry-content-im";

function TelemetryPage() {
  const params = useSearchParams();
  const mode = params.get("mode") || "comparison-mode";

  return mode === "comparison-mode" ? (
    <TelemetryContentCM />
  ) : (
    <TelemetryContentIM />
  );
}

export default TelemetryPage;
