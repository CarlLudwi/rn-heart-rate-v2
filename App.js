import React, { Component } from 'react'
import Amplify from 'aws-amplify'
import { AWSIoTProvider } from '@aws-amplify/pubsub' 
import { createStackNavigator } from '@react-navigation/stack'
import { NavigationContainer } from '@react-navigation/native'
import HeartRate from './app/pages/HeartRatePage/heartRatePage'

const Stack = createStackNavigator()

Amplify.addPluggable(new AWSIoTProvider({
  aws_pubsub_region: 'ap-southeast-1',
  aws_pubsub_endpoint: 'wss://a2aiyjbqlzz26r-ats.iot.ap-southeast-1.amazonaws.com/mqtt',
}));

export default class App extends Component {

  render() {
    return (
      <NavigationContainer>
        <Stack.Navigator
            screenOptions={{
            headerShown: false
          }}>
            <Stack.Screen name="HeartRate" component={HeartRate} />
        </Stack.Navigator>
      </NavigationContainer>
    )
  }
}