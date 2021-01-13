import { StyleSheet } from 'react-native'
import { colors, font } from './variables'

export const deviceStatusStyles = StyleSheet.create({
  deviceStatus: {
    color: font.fontAccent,
    fontFamily: font.fontFamily, 
    borderRadius: 10,   
    fontSize: 15,
    // backgroundColor:'#A92222',
    backgroundColor: colors.accent, 
    padding: 15, 
    margin: 5,
    textAlign: 'center',
    elevation: 5
  }
})