interface Props {
  params: { id: string };
}

export default function CamperDetailsPage({ params }: Props) {
  return (
    <main>
      <h1>Camper details</h1>
      <p>ID: {params.id}</p>
    </main>
  );
}