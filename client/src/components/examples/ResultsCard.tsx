import { ResultsCard } from '../ResultsCard'

export default function ResultsCardExample() {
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

  return <ResultsCard result={mockResult} />
}
