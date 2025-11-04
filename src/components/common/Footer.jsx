const Footer = () => {
  return (
    <footer className="bg-background-darker border-t border-db-orange/30 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-db-orange rounded-full flex items-center justify-center">
              <span className="text-white font-orbitron font-bold text-sm">
                龍
              </span>
            </div>
            <span className="font-orbitron text-lg text-white">
              DB Universe
            </span>
          </div>

          <div className="text-center md:text-right">
            <p className="text-text-muted font-rajdhani">
              © 2024 Dragon Ball Universe. Tous droits réservés.
            </p>
            <p className="text-text-muted text-sm mt-1">
              Données provenant de Dragon Ball API
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
