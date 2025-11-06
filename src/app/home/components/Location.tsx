"use client";

import React from "react";
import { Stack, Typography } from "@mui/material";

type LocationProps = {
  lat?: number;
  lon?: number;
  zoom?: number;
  label?: string;
};

export default function Location({
  lat = -23.6469271,
  lon = -46.5600421,
  zoom = 17,
  label = "Localização do local",
}: LocationProps) {
  const src = `https://www.google.com/maps?q=${lat},${lon}&z=${zoom}&output=embed`;

  return (
    <>
      <Typography margin={0.48} color="white" variant="h5">
        Localizacao
      </Typography>
        <iframe
          title={label}
          src={src}
          style={{
            border: 0,
            borderRadius: "20px",
            width: "100%",
            height: "320px",
          }}
          loading="lazy"
        />
    </>
  );
}
