import { useState } from "react";
import { dragonBallService } from "../services/dragonBallService";
import Button from "./ui/Button";

const TestAPI = () => {
  const [testResult, setTestResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const testCharacters = async () => {
    try {
      setLoading(true);
      setTestResult("Test des personnages en cours...");

      const response = await dragonBallService.getCharacters(1, 5);
      const data = response.data || [];

      setTestResult(
        `✅ Personnages: ${data.length} chargés (${
          dragonBallService.useMockData ? "données mockées" : "API live"
        })`
      );
      console.log("Characters data:", data);

      updateStatus();
    } catch (error) {
      setTestResult(`❌ Erreur: ${error.message}`);
      console.error("Test error:", error);
    } finally {
      setLoading(false);
    }
  };

  const testPlanets = async () => {
    try {
      setLoading(true);
      setTestResult("Test des planètes en cours...");

      const response = await dragonBallService.getPlanets();
      const data = response.data || [];

      setTestResult(
        `✅ Planètes: ${data.length} chargées (${
          dragonBallService.useMockData ? "données mockées" : "API live"
        })`
      );
      console.log("Planets data:", data);

      updateStatus();
    } catch (error) {
      setTestResult(`❌ Erreur: ${error.message}`);
      console.error("Test error:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = () => {
    setStatus(dragonBallService.getStatus());
  };

  const testAll = async () => {
    setTestResult("Test complet en cours...");
    await testCharacters();
    await new Promise((resolve) => setTimeout(resolve, 1000));
    await testPlanets();
    updateStatus();
  };

  return (
    <div className="bg-background-dark p-6 rounded-lg space-y-4 border border-db-orange/30">
      <h3 className="font-orbitron text-xl text-db-yellow">
        Test de l'API Dragon Ball
      </h3>

      <div className="flex gap-3 flex-wrap">
        <Button onClick={testCharacters} disabled={loading}>
          Test Personnages
        </Button>
        <Button onClick={testPlanets} variant="secondary" disabled={loading}>
          Test Planètes
        </Button>
        <Button onClick={testAll} variant="success" disabled={loading}>
          Test Complet
        </Button>
      </div>

      {testResult && (
        <div
          className={`p-3 rounded-lg ${
            testResult.includes("✅")
              ? "bg-db-green/20 border border-db-green"
              : "bg-db-red/20 border border-db-red"
          }`}
        >
          <p
            className={
              testResult.includes("✅") ? "text-db-green" : "text-db-red"
            }
          >
            {testResult}
          </p>
        </div>
      )}

      {status && (
        <div className="bg-db-blue/10 border border-db-blue/30 rounded-lg p-3">
          <h4 className="font-semibold text-db-blue text-sm mb-2">
            Statut du service
          </h4>
          <div className="text-xs text-text-muted space-y-1">
            <p>
              Mode:{" "}
              <strong>
                {status.useMockData ? "Données mockées" : "API live"}
              </strong>
            </p>
            <p>
              Cache: <strong>{status.cacheSize} requêtes</strong>
            </p>
            <p>
              Proxy:{" "}
              <strong>
                {import.meta.env.DEV ? "Vite Dev Proxy" : "Production"}
              </strong>
            </p>
          </div>
        </div>
      )}

      {loading && (
        <div className="flex items-center gap-2 text-db-blue">
          <div className="db-loader w-4 h-4 border-t-db-blue"></div>
          <span>Chargement...</span>
        </div>
      )}
    </div>
  );
};

export default TestAPI;
