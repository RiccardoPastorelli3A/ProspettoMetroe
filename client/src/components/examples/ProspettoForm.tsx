import { ProspettoForm } from '../ProspettoForm'

export default function ProspettoFormExample() {
  const handleSubmit = (data: any) => {
    console.log('Form submitted:', data)
  }

  return <ProspettoForm onSubmit={handleSubmit} />
}
