

import React from "react";

type Props = { children?: React.ReactNode; className?: string };


export function Card({ children, className = "" }: Props) {
  return <div className={`rounded-lg shadow-md overflow-hidden ${className}`}>{children}</div>;
}


export function CardContent({ children, className = "" }: Props) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}
