"use client";

import { useDetails } from "@/components/DetailsProvider";

function TelemetryPage() {
  const details = useDetails();
  console.log(details);

  return <div>TelemetryPage</div>;
}

export default TelemetryPage;
