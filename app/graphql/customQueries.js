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

export const customOnCreateHeartRateDate = /* GraphQL */ `
  subscription OnCreateHeartRateDate {
    onCreateHeartRateDate {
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
  }
`;