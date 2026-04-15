import { Button } from "@mui/material";
import React from "react";

interface SSOLoginProps {
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
    label: string;
    icon: React.ReactNode;
}

export default function SSOLoginButton({ onClick, label, icon }: SSOLoginProps) {
    return (
        <Button 
            variant="contained" 
            onClick={onClick}
            startIcon={icon}
            sx={{
                width: "350px", 
                py: 1.2,
                textTransform: "none", 
                fontSize: "1rem",
                borderRadius: "8px", 
                backgroundColor: "#0062cc", 
                '&:hover': {
                    backgroundColor: "#0056b3",
                },
                boxShadow: "none"
            }}
        >
            {label}
        </Button>
    );
}