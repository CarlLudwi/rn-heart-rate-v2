import React, { Component } from 'react'
import { Text } from 'react-native'
import { deviceStatusStyles } from '../styles/deviceStatus'

export class DeviceStatus extends Component {
  render() {
    return (
      <Text style={deviceStatusStyles.deviceStatus}>
        No Device Connected
      </Text>
    )
  }
}

export default DeviceStatus