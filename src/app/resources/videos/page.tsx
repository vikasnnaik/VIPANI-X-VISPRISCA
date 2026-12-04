import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import VideosClient from "./VideosClient";

export const metadata: Metadata = buildMetadata({
  title: "Video Walkthroughs & Software Demos | Vipani",
  description:
    "Short walkthroughs of ERP dashboards, websites, automation pipelines and custom software built by Vipani.",
  path: "/resources/videos",
});

export default function Page() {
  return (
    <>
      <VideosClient />
    </>
  );
}
