export const customListHeartRateDates = /* GraphQL */ `
  query ListHeartRateDates(
    $filter: ModelHeartRateDateFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listHeartRateDates(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        date {
          items {
            bpm
            time
          }
        }
        createdAt
        updatedAt
      }
      nextToken
    }
  }
`;