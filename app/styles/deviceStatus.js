import { StyleSheet } from 'react-native'
import { font } from './variables'

export const deviceStatusStyles = StyleSheet.create({
  deviceStatus: {
    color: font.fontColor,
    fontFamily: font.fontFamily,
    fontSize: 15,
    backgroundColor:'#A92222', 
    padding: 15, 
    textAlign: 'center'
  }
})