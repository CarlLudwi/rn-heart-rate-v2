import React, { Component } from 'react'
import { Text } from 'react-native'
import { deviceStatusStyles } from '../styles/deviceStatus'

export class DeviceStatus extends Component {

  render() {
    return (
      <Text style={deviceStatusStyles.deviceStatus}>
        {/* {this.props.isDeviceReady ? this.props.clientID : 'No Device Connected'} */}
        ESP32-LilyGo
      </Text>
    )
  }
}

export default DeviceStatus