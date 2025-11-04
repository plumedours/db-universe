import TestAPI from "../components/TestAPI";

const Debug = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="font-orbitron text-4xl text-white mb-4">Debug API</h1>
        <p className="text-text-muted">
          Page de test pour vérifier le fonctionnement de l'API
        </p>
      </div>
      <TestAPI />
    </div>
  );
};

export default Debug;
