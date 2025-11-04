const Loading = ({ size = "large", text = "Chargement..." }) => {
  const sizes = {
    small: "w-8 h-8",
    medium: "w-12 h-12",
    large: "w-16 h-16",
  };

  return (
    <div className="flex flex-col items-center justify-center py-8 space-y-4">
      <div
        className={`db-loader ${sizes[size]} border-t-db-orange border-r-db-blue border-b-db-yellow border-l-db-red`}
      ></div>
      <p className="text-text-muted font-rajdhani animate-pulse">{text}</p>
    </div>
  );
};

export default Loading;
