import React, { Component } from 'react'
import { View, StyleSheet, Text, } from 'react-native'
import AnimatorNumber from 'react-native-animate-number'
import Amplify from 'aws-amplify'
import { AWSIoTProvider } from '@aws-amplify/pubsub' 

Amplify.addPluggable(new AWSIoTProvider({
  aws_pubsub_region: 'ap-southeast-1',
  aws_pubsub_endpoint: 'wss://a2aiyjbqlzz26r-ats.iot.ap-southeast-1.amazonaws.com/mqtt',
}));

export default class App extends Component {

  state = {
    value:{
      message:0
    }
  }
  
  UNSAFE_componentWillMount(){
    Amplify.PubSub.subscribe('ESP32-LilyGo').subscribe({
      next: msg => {
        this.setState(
          this.state = msg
        )
      }
    })
  }

  render() {
    
    const message = this.state.value.message

    return (
      <View style={styles.wrapper}>
        <View style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'flex-end'
          }} >
          <Text style={styles.heartRateNumber}>
            <AnimatorNumber value={message ? message : 0} countBy={2}/>
          </Text>
        </View>
        <View style={styles.container}>
          <Text style={styles.fontSettings}>BPM</Text>
        </View>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    padding: 20,
    backgroundColor: '#C62828'
  },
  container: {
    flex: 1,
    alignItems: 'center'
  },
  fontSettings: {
    fontFamily: 'segoe ui',
    fontWeight: 'normal',
    fontSize: 12,
    color: '#FBFAFA',
    alignItems: 'center'
  },
  heartRateNumber: {
    fontFamily: 'segoe ui',
    fontWeight: 'normal',
    fontSize: 80,
    color: '#FBFAFA',
    alignItems: 'center'
  }
})