import { gql } from "@apollo/client";


export const GET_CHARACTER_BY_ID = gql`
  query GetCharacterById($id: ID!)  {
    character(id: $id) {
      id
      name
      species
      status
      image
      origin {
        name
      }
    }
  }
`;



export const GET_SIMPLE_CHARACTERS = gql`
  query GetSimpleCharacters($page: Int) {
    characters(page: $page) {
      info {
        next
        prev
        pages
      }
      results {
        id
        name
        image
        status
        species
        origin {
          name
        }
      }
    }
  }
`;