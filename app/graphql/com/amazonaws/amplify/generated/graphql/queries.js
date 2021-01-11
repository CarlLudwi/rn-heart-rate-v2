/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const getHeartRateDate = /* GraphQL */ `
  query GetHeartRateDate($id: ID!) {
    getHeartRateDate(id: $id) {
      id
      date {
        nextToken
      }
      createdAt
      updatedAt
    }
  }
`;
export const listHeartRateDates = /* GraphQL */ `
  query ListHeartRateDates(
    $filter: ModelHeartRateDateFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listHeartRateDates(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        createdAt
        updatedAt
      }
      nextToken
    }
  }
`;
export const getHeartRatesPerDate = /* GraphQL */ `
  query GetHeartRatesPerDate($id: ID!) {
    getHeartRatesPerDate(id: $id) {
      id
      bpm
      time
      perDateId {
        id
        createdAt
        updatedAt
      }
      createdAt
      updatedAt
    }
  }
`;
export const listHeartRatesPerDates = /* GraphQL */ `
  query ListHeartRatesPerDates(
    $filter: ModelHeartRatesPerDateFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listHeartRatesPerDates(
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        bpm
        time
        createdAt
        updatedAt
      }
      nextToken
    }
  }
`;
