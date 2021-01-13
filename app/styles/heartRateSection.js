import { StyleSheet } from 'react-native'
import { colors, font } from './variables'

export const heartRateSectionStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.tersierColor,
    padding: 5,
    paddingBottom: 10,
    paddingHorizontal: 5,
    borderRadius: 10,
    elevation: 10
  },
  categoryContainer: {
    justifyContent:'center',
    alignItems: 'center',
  },
  measuringWrapper: {
    flex: 3,
    flexDirection: 'row',
    marginTop: 10
  },
  categoryFont: {
    fontFamily: font.fontFamily,
    fontSize: 12,
    color: font.fontAccent,
  },
  measuringContainer: {
    flex: 1,
    backgroundColor: colors.quarterColor,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    elevation: 10,
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  heartButtonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartRateResult: {
    fontFamily: font.fontFamily,
    color: font.fontColor,
    fontWeight: 'normal',
    fontSize: 15
  },
  heartRateNumber: {
    fontFamily: font.fontFamily,
    fontWeight: 'normal',
    fontSize: 40,
    color: font.fontAccent,
    alignItems: 'center'
  },
  heartRateNumberEstimation: {
    fontSize: 100,
    color: '#CBA68B'
  },
  startButton: {
    margin: 15,
    elevation: 5,
    backgroundColor: colors.accent
  },
})