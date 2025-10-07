import { useState } from "react";
import { ProspettoForm } from "@/components/ProspettoForm";
import { ResultsCard } from "@/components/ResultsCard";
import { PrintView } from "@/components/PrintView";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Printer, GraduationCap } from "lucide-react";
import { type Prospetto, type ProspettoResult } from "@shared/schema";

export default function Home() {
  const [result, setResult] = useState<ProspettoResult | null>(null);

  const handleSubmit = (data: Prospetto) => {
    const oreStandard = data.classiStandard * 5;
    const orePrime = data.classiPrime * 1;
    const oreQuinte = data.classiQuinte * 1;
    const oreTotali = oreStandard + orePrime + oreQuinte;

    const prospettoResult: ProspettoResult = {
      ...data,
      oreStandard,
      orePrime,
      oreQuinte,
      oreTotali,
    };

    setResult(prospettoResult);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-2xl font-display font-bold" data-testid="text-app-title">
              ProspettoMetro
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <p className="text-lg text-muted-foreground">
            Calcola le ore preventivate per i professori in base alla distribuzione delle classi
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-display">
                Inserisci Dati
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ProspettoForm onSubmit={handleSubmit} />
            </CardContent>
          </Card>

          <div className="space-y-4">
            {result ? (
              <>
                <ResultsCard result={result} />
                <Button
                  onClick={handlePrint}
                  variant="outline"
                  className="w-full"
                  data-testid="button-stampa"
                >
                  <Printer className="mr-2 h-4 w-4" />
                  Stampa Prospetto
                </Button>
                <PrintView result={result} />
              </>
            ) : (
              <Card className="border-dashed">
                <CardContent className="py-12">
                  <p className="text-center text-muted-foreground">
                    Compila il modulo per visualizzare i risultati
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        <div className="mt-12 p-6 bg-muted/50 rounded-md">
          <h3 className="font-semibold mb-2">Formula di Calcolo</h3>
          <p className="text-sm text-muted-foreground">
            Ore Totali = (Classi Standard × 5) + (Classi Prime × 1) + (Classi Quinte × 1)
          </p>
        </div>
      </main>

      <footer className="border-t mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-6">
          <p className="text-sm text-muted-foreground text-center">
            ProspettoMetro - Strumento per amministratori scolastici
          </p>
        </div>
      </footer>
    </div>
  );
}
