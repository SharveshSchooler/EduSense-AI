import React from "react";
import pixoBotAvatar from "../assets/images/pixo_sprout_bot_1791617547815.jpg";

interface AIBotLogoProps {
  className?: string;
  alt?: string;
}

export const AIBotLogo: React.FC<AIBotLogoProps> = ({
  className = "w-6 h-6 rounded-full object-cover",
  alt = "PIXO AI Bot",
}) => {
  return (
    <img
      src={pixoBotAvatar}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`rounded-full object-cover shrink-0 ${className}`}
    />
  );
};
