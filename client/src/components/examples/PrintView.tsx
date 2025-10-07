import { PrintView } from '../PrintView'

export default function PrintViewExample() {
  const mockResult = {
    nomeProf: "Prof. Mario Rossi",
    classiStandard: 3,
    classiPrime: 2,
    classiQuinte: 1,
    oreStandard: 15,
    orePrime: 2,
    oreQuinte: 1,
    oreTotali: 18
  }

  return (
    <div className="p-4 bg-white">
      <p className="mb-4 text-sm text-muted-foreground">
        Questo componente viene visualizzato solo in stampa
      </p>
      <PrintView result={mockResult} />
    </div>
  )
}
