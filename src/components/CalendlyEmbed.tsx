"use client"

import React, { useEffect } from "react";

const CalendlyEmbed = ({ url }: { url: string }) => {
  useEffect(() => {
    const head = document.querySelector("head");
    const script = document.createElement("script");
    script.setAttribute(
      "src",
      "https://assets.calendly.com/assets/external/widget.js"
    );
    head?.appendChild(script);
  }, []);



  return (
    <>
      <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet"></link>
      <meta name="color-scheme" content="light dark" />
      <div
        className="calendly-inline-widget "
        data-url={url}
        data-resize="true"
        style={{ minHeight: "650px", width: "100%", backgroundColor: "transparent", colorScheme: "dark" }}
      // style="min-width:320px;height:700px;"
      >
      </div >
    </>

  );
};

export default CalendlyEmbed;