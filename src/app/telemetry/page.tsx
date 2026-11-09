import { Suspense } from "react";
import Loading from "@/components/Loading";
import TelemetryContent from "./telemetry-content";

function TelemetryPage() {
  return (
    <Suspense fallback={<Loading />}>
      <TelemetryContent />
    </Suspense>
  );
}

export default TelemetryPage;
