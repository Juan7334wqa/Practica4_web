'use client';

import { GET_CHARACTER_BY_ID } from "@/features/characters/queries";
import { GetCharacterByIdQuery, GetCharacterByIdQueryVariables } from "@/gql/graphql";
import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import styles from "./page.module.css";


const DetallePage = () => {
  const { id } = useParams() as { id: string };
  const { data, loading, error } = useQuery<GetCharacterByIdQuery, GetCharacterByIdQueryVariables>(GET_CHARACTER_BY_ID, { variables: { id } });

 if (loading) return <p className={styles.message}>loading...</p>;
  if (error) return <p className={styles.message}>Error: {error.message}</p>;
  if (!data?.character) return <p className={styles.message}>Personaje no encontrado</p>;

  return (
    <div className={styles.container}>

      <div className={styles.card}>
        <h1 className={styles.title}>{data.character.name}</h1>

        {data.character.image && (
          <img
            src={data.character.image}
            alt={data.character.name ?? "personaje"}
            className={styles.image}
          />
        )}

        <div className={styles.info}>
          <p><strong>Especie:</strong> {data.character.species}</p>
          <p><strong>Estado:</strong> {data.character.status}</p>
          <p><strong>Origen:</strong> {data.character.origin?.name ?? "Desconocido"}</p>
        </div>
      </div>
    </div>
  );
};

export default DetallePage;