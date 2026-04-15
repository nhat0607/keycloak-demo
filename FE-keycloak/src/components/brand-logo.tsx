import { Box } from "@mui/material";
// import React from "react";

interface BrandLogoProps {
    width?: string | number;
    height?: string | number;
}
export default function BrandLogo({ width = "40", height = "40" }: BrandLogoProps) {
    return (
        <Box sx={{ mb: 2 }}>
            <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
        </Box>
    );
}