'use client';

import Link from "next/link";
import { useState } from "react";
import { useQuery } from "@apollo/client/react";
import { GET_SIMPLE_CHARACTERS } from "@/features/characters/queries";
import {
  GetSimpleCharactersQuery,
  GetSimpleCharactersQueryVariables,
} from "@/gql/graphql";

const Home = () => {
  const [page, setPage] = useState(1);

  const { data, loading, error } = useQuery<GetSimpleCharactersQuery,GetSimpleCharactersQueryVariables>(GET_SIMPLE_CHARACTERS, 
    {variables: { page },notifyOnNetworkStatusChange: true,});

  if (loading && !data) {
    return <p>Cargando...</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div>
      <h1>Personajes</h1>

      <p>Página actual: {page}</p>

      {data?.characters?.results?.map((e) =>
        e ? (
          <div key={e.id}>
            <p>{e.name}</p>
            <p>{e.status}</p>

            {e.image && (
              <img src={e.image} alt={e.name ?? "personaje"}width="200"/>
            )}

            <Link href={`/detalle/${e.id}`}>Detalle</Link>
          </div>
        ) : null
      )}

      <div>
        <button type="button" onClick={() => setPage((prev) => prev - 1)} disabled={!data?.characters?.info?.prev}>
          Anterior
          </button>

        <span>
          {" "}Página {page} de {data?.characters?.info?.pages ?? 1}{" "}
        </span>

        <button type="button" onClick={() => setPage((prev) => prev + 1)} disabled={!data?.characters?.info?.next}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default Home;