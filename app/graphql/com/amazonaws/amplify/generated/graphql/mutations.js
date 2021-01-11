/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const createHeartRateDate = /* GraphQL */ `
  mutation CreateHeartRateDate(
    $input: CreateHeartRateDateInput!
    $condition: ModelHeartRateDateConditionInput
  ) {
    createHeartRateDate(input: $input, condition: $condition) {
      id
      date {
        nextToken
      }
      createdAt
      updatedAt
    }
  }
`;
export const updateHeartRateDate = /* GraphQL */ `
  mutation UpdateHeartRateDate(
    $input: UpdateHeartRateDateInput!
    $condition: ModelHeartRateDateConditionInput
  ) {
    updateHeartRateDate(input: $input, condition: $condition) {
      id
      date {
        nextToken
      }
      createdAt
      updatedAt
    }
  }
`;
export const deleteHeartRateDate = /* GraphQL */ `
  mutation DeleteHeartRateDate(
    $input: DeleteHeartRateDateInput!
    $condition: ModelHeartRateDateConditionInput
  ) {
    deleteHeartRateDate(input: $input, condition: $condition) {
      id
      date {
        nextToken
      }
      createdAt
      updatedAt
    }
  }
`;
export const createHeartRatesPerDate = /* GraphQL */ `
  mutation CreateHeartRatesPerDate(
    $input: CreateHeartRatesPerDateInput!
    $condition: ModelHeartRatesPerDateConditionInput
  ) {
    createHeartRatesPerDate(input: $input, condition: $condition) {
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
export const updateHeartRatesPerDate = /* GraphQL */ `
  mutation UpdateHeartRatesPerDate(
    $input: UpdateHeartRatesPerDateInput!
    $condition: ModelHeartRatesPerDateConditionInput
  ) {
    updateHeartRatesPerDate(input: $input, condition: $condition) {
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
export const deleteHeartRatesPerDate = /* GraphQL */ `
  mutation DeleteHeartRatesPerDate(
    $input: DeleteHeartRatesPerDateInput!
    $condition: ModelHeartRatesPerDateConditionInput
  ) {
    deleteHeartRatesPerDate(input: $input, condition: $condition) {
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
