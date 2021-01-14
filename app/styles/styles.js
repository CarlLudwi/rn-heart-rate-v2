import { StyleSheet } from 'react-native'
import { colors, font } from './variables'

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    elevation: 10,
    backgroundColor: colors.primaryColor
  },
  container: {
    flex: 3,
    marginVertical: 10,
    marginHorizontal: 5
  },
  fontSettings: {
    fontFamily: font.fontFamily,
    fontWeight: 'normal',
    fontSize: 12,
    color: font.fontColor,
    alignItems: 'center'
  },
  chartContainer: {
    elevation: 10,
    borderRadius: 10,
    marginHorizontal: 5,
    paddingVertical: 10,
    paddingHorizontal: 5,
    backgroundColor: '#FFFFFF',
    flex: 2
  },
  chartTitle: {
    fontSize: 20,
    fontFamily: font.fontFamily,
    fontWeight: 'bold'
  }
})