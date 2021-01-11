import { StyleSheet } from 'react-native'
import { colors, font } from './variables'

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    elevation: 10,
    backgroundColor: colors.primaryColor
  },
  container: {
    flex: 1,
    alignItems: 'center'
  },
  fontSettings: {
    fontFamily: font.fontFamily,
    fontWeight: 'normal',
    fontSize: 12,
    color: font.fontColor,
    alignItems: 'center'
  },
  heartRateNumber: {
    fontFamily: font.fontFamily,
    fontWeight: 'normal',
    fontSize: 80,
    color: font.fontColor,
    alignItems: 'center'
  },
  startButton: {
    margin: 15,
    elevation: 5,
    backgroundColor: colors.primaryColor
  },
})