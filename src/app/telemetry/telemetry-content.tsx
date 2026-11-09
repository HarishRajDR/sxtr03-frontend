"use client";

import { X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Loading from "@/components/Loading";
import { Button } from "@/components/ui/Button";

const API_URL = process.env.NEXT_PUBLIC_SXTR03_BACKEND_API_URL;

function TelemetryContent() {
  const router = useRouter();

  const [loading, setLoading] = useState<boolean>(true);

  const params = useSearchParams();
  const query = params.toString();

  useEffect(() => {
    const fetchTelemetry = async () => {
      try {
        const response = await fetch(`${API_URL}/telemetry?${query}`);

        const json = await response.json();
        console.log(json);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchTelemetry();
  }, [query]);

  if (loading) {
    return (
      <div className="w-full h-[calc(100dvh-3.5rem)] flex items-center justify-center">
        <Loading />
      </div>
    );
  }

  return (
    <section className="w-full flex items-center justify-center">
      <div className="max-w-270">
        <div className="flex w-full justify-between items-center">
          <h1 className="font-bold">{"Telemetry"}</h1>
          <Button variant="secondary" onPress={() => router.push("/")}>
            <X size={16} />
            <span>{"Exit"}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default TelemetryContent;
