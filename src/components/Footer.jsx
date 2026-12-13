import { Camera, Share2, Music2 } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-white border-top py-3 mt-auto">
      <div className="container d-flex justify-content-between align-items-center">
        <span className="text-muted small">
          © 2026 HypeVault — Todos los derechos reservados
        </span>
        <div className="d-flex gap-3">
          <a href="#instagram" className="text-dark" aria-label="Instagram">
            <Camera size={20} />
          </a>
          <a href="#facebook" className="text-dark" aria-label="Facebook">
            <Share2 size={20} />
          </a>
          <a href="#tiktok" className="text-dark" aria-label="TikTok">
            <Music2 size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};
