import { StyleSheet } from 'react-native'
import { colors, font } from './variables'

export const historyStyles = StyleSheet.create({
  historyContainer: {
    backgroundColor: colors.secondaryColor
  },
  history: {
    backgroundColor: colors.secondaryColor,
    paddingVertical: 5
  },
  historyTitle: {
    fontFamily: font.fontFamily,
    color: font.fontColor,
    fontSize: 15
  },
  historyItemContainer: {
    paddingHorizontal: 10,
    paddingVertical: 0
  },
  historyItem: {
    backgroundColor: colors.accent,
    borderRadius: 3,
    marginVertical: 3,
    elevation: 5
  },
  historyItemTitle: {
    fontFamily: font.fontFamily,
    fontSize: 15,
    color: font.fontColor,
    marginVertical: 5
  },
  historyItemTime: {
    textAlignVertical: 'center',
    fontFamily: font.fontFamily,
    fontSize: 13,
    marginRight: 10
  },
  historyItemBPM: {
    fontFamily: font.fontFamily,
    fontSize: 13
  },
})