import React, { Component } from 'react'
import { View, Text, ScrollView } from 'react-native'
import { Button } from 'react-native-paper'
import AnimatorNumber from 'react-native-animate-number'
import Amplify, { API, graphqlOperation } from 'aws-amplify'
import { styles } from '../../styles/styles'
import Accordion from '../../components/Accordion'
import DeviceStatus from '../../components/DeviceStatus'
import { historyStyles } from '../../styles/history'
import { createHeartRateDate, createHeartRatesPerDate } from '../../graphql/com/amazonaws/amplify/generated/graphql/mutations'
import { getHeartRateDate } from '../../graphql/com/amazonaws/amplify/generated/graphql/queries'

export default class HeartRate extends Component {

  state = {
    value: {
      message:0
    },
    date:'',
    heartRateDates:[],
    heartRatesPerDates:[],
    checkHeartRateDate:{}
  }

  getHeartRate(){
    Amplify.PubSub.subscribe('ESP32-LilyGo').subscribe({
      next: msg => {
        this.setState(
          this.state = msg
        )  
      },
      error: error => console.error(error),
      close: () => Amplify.PubSub.subscribe('ESP32-LilyGo').unsubscribe()
    })
  }

  checkDate = async(dateID) => {
    try {
      const heartRateData = await API.graphql(graphqlOperation(getHeartRateDate, { id:dateID }))
      console.log('Date ' + heartRateData.data.getHeartRateDate.id + ' is available')
    } catch (err) {
      console.log('Date ' + dateID + ' is unavailable')
      return false
    }
    return true
  }

  newHeartRateHeaderDate = async(bpm, dateID) => {
    const heartRateHeader = { id:dateID }
    try{
      await API.graphql(graphqlOperation(createHeartRateDate, { input:heartRateHeader }))
      console.log('Success to create heart rate header data ' + dateID)
    } catch (err) {
      console.log('Failed to create header at date ' + dateID)
    }
    await this.createHeartRate(bpm, dateID)
  }

  createHeartRate = async(bpm) => {
    let date = new Date('2021-01-12T16:05:46.299Z')
    let dateID = date.toLocaleDateString()
    let time = date.getUTCHours() + ":" + date.getUTCMinutes()
    if(await this.checkDate(dateID)){
      const heartRatesPerDate = { bpm, time, heartRatesPerDatePerDateIdId:dateID }
      try{
        await API.graphql(graphqlOperation(createHeartRatesPerDate, { input: heartRatesPerDate }))
        console.log('Success to create heart rate per date ', dateID)
      } catch (err) {
        console.log('Error inserting heart rate at date ', dateID)
      }
    } else {
      await this.newHeartRateHeaderDate(bpm, dateID)
    }
  }

  render() {

    const message = this.state.value.message

    return (
      <>
        <View style={styles.wrapper}>
          <DeviceStatus/>
          <View style={[styles.container, {justifyContent: 'flex-end'}]} >
            <Text style={styles.heartRateNumber}>
              <AnimatorNumber value={message ? message : 0} countBy={2}/>
            </Text>
          </View>
          <View style={styles.container}>
            <Text style={styles.fontSettings}>BPM</Text>
            <Button style={styles.startButton} icon='cards-heart' mode="contained" onPress={() => this.createHeartRate(message)}>
              Measure
            </Button>
          </View>
          <View style={historyStyles.historyContainer}>
            <ScrollView>
              <Accordion/>
            </ScrollView>
          </View>
        </View>
      </>
    )
  }
}