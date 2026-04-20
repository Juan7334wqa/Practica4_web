'use client';

import { GET_CHARACTER_BY_ID } from "@/features/characters/queries";
import { GetCharacterByIdQuery, GetCharacterByIdQueryVariables } from "@/gql/graphql";
import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";

const DetallePage = () => {
  const { id } = useParams() as { id: string };
  const { data, loading, error } = useQuery<GetCharacterByIdQuery, GetCharacterByIdQueryVariables>(GET_CHARACTER_BY_ID, { variables: { id } });

  if (loading) return <p>loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data?.character) return <p>Personaje no encontrado</p>;

  return (
    <div>
      <p>{data.character.name}</p>
      <p>{data.character.species}</p>
      <p>{data.character.status}</p>
      <p>{data.character.origin?.name ?? "Desconocido"}</p>
    </div>
  );
};

export default DetallePage;