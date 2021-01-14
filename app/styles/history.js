import { StyleSheet } from 'react-native'
import { color } from 'react-native-reanimated'
import { colors, font } from './variables'

export const historyStyles = StyleSheet.create({
  historyWrapper: {
    flex: 1
  },
  historyContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: colors.secondaryColor,
    borderRadius: 10,
    elevation: 15,
  },
  history: {
    borderColor: colors.secondaryColor,
    borderWidth: 1,
    backgroundColor: colors.secondaryColor,
    borderRadius: 10,
    paddingVertical: 5
  },
  historyTitle: {
    fontFamily: font.fontFamily,
    color: font.fontAccent,
    fontSize: 15
  },
  historyItemContainer: {
    paddingHorizontal: 15,
    paddingBottom: 5
  },
  historyItem: {
    backgroundColor: font.fontAccent,
    marginVertical: 3,
    elevation: 5
  },
  historyItemTitle: {
    fontFamily: font.fontFamily,
    fontSize: 15,
    color: font.fontAccent,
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