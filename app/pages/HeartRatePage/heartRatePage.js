import React, { Component } from 'react'
import { View, Text, ScrollView } from 'react-native'
import AnimatorNumber from 'react-native-animate-number'
import Amplify, { API, graphqlOperation } from 'aws-amplify'
import { styles } from '../../styles/styles'
import Accordion from '../../components/Accordion'
import DeviceStatus from '../../components/DeviceStatus'
import { historyStyles } from '../../styles/history'
import { heartRateSectionStyles } from '../../styles/heartRateSection'
import { createHeartRateDate, createHeartRatesPerDate } from '../../graphql/com/amazonaws/amplify/generated/graphql/mutations'
import { getHeartRateDate } from '../../graphql/com/amazonaws/amplify/generated/graphql/queries'
import { LineChart } from "react-native-chart-kit";
import { Dimensions } from "react-native";
import { Icon } from 'react-native-elements'
import { colors } from '../../styles/variables'

export default class HeartRate extends Component {

  state = {
    datas: [70, 85, 75],
    value: {
      state:{
        reported:{
          avg_bpm: 0
        }
      }
    },
    clientID:'',
    isBeating:false,
    isDeviceReady:true,
    date:'',
    heartRateDates:[],
    heartRatesPerDates:[],
    checkHeartRateDate:{}
  }

  async componentDidMount(){
    Amplify.PubSub.subscribe(
      [
        '$aws/events/presence/connected/ESP32-LilyGo'
      , '$aws/events/presence/disconnected/ESP32-LilyGo'
    ]
    ).subscribe({
      next: msg => {
        if(msg.value.eventType === 'connected'){
          this.setState({
            clientID: msg.value.clientId,
            isDeviceReady: true
          })
          console.log('device : ', msg.value.clientId)
        }
        else if(msg.value.eventType === 'disconnected') {
          this.setState({
            isDeviceReady: false
          })
          console.log('disconnected')
        }
      },
      error: error => console.error(error),
      close: () => console.log('Done') 
    })
  }

  getHeartRate(){
    const subscribe = Amplify.PubSub.subscribe('$aws/things/ESP32-LilyGo/shadow/update').subscribe({
      next: msg => {
        this.setState({
          value: msg.value,
          isBeating: true
        })
      },
      error: error => console.error('Fail to get heart rate ', error),
      close: () => console.log("Done")
    })
    setTimeout(
      () => {
        this.setState({
          isBeating: false
        })
        subscribe.unsubscribe()      
        this.createHeartRate(this.state.value.state.reported.avg_bpm)
      }, 10000)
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
    let date = new Date()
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

  getFormattedDate(){
    let date = new Date
    let
      month = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      days  = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  
    return days[date.getDay()]+', '+date.getDate()+' '+month[date.getMonth()]+' '+' '+date.getFullYear()
  }

  render() {

    const avgBpm = this.state.value.state.reported.avg_bpm

    let buttonState = ''
    if(this.state.isDeviceReady){
      buttonState = 
      <Icon raised size={70} name='heartbeat' type='font-awesome' color={colors.accent} onPress={async() => this.getHeartRate()} />
    } else {
      buttonState = 
      <Icon disabled raised size={70} name='heartbeat' type='font-awesome' color={colors.accent} />
    }

    const chartConfig = {
      backgroundGradientFrom: "#FFFFFF",
      backgroundGradientFromOpacity: 0,
      backgroundGradientTo: "#FFFFFF",
      backgroundGradientToOpacity: 0,
      color: (opacity = 1) => `rgba(198, 40, 40, ${opacity})`,
      labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    };

    const screenWidth = Dimensions.get("window").width - 20;

    return (
      <>
        <View style={styles.wrapper}>
          <DeviceStatus clientID={this.state.clientID} isDeviceReady={this.state.isDeviceReady}/>
          <View style={styles.chartContainer}>
            <View style={{marginLeft:10}}>
              <Text style={styles.chartTitle}>
                Heart Rate Measurement
              </Text>
              <Text>
                {this.getFormattedDate()}
              </Text>
            </View>
            <View>
              <LineChart
                data={{
                  datasets: [
                    {
                      data: (this.state.datas.length < 1) ? [0] : this.state.datas,
                      color: (opacity = 1) => `rgba(198, 40, 40, ${opacity})`,
                      strokeWidth: 3
                    }
                  ],
                }}
                width={screenWidth}
                height={250}
                verticalLabelRotation={30}
                chartConfig={chartConfig}
                withHorizontalLabels={true}
                withHorizontalLines={true}
                withVerticalLines={false}
                segments={2}
                bezier
              />
            </View>
          </View>
          <View style={styles.container}>
            <View style={heartRateSectionStyles.container}>
              <View style={{flexDirection: 'row', justifyContent:'space-around'}}>
                <View style={heartRateSectionStyles.categoryContainer}>
                  <Text style={heartRateSectionStyles.heartRateNumber}>
                    <AnimatorNumber value={85} countBy={2}/>
                    <Text style={heartRateSectionStyles.categoryFont}>BPM</Text>
                  </Text>
                  <Text style={heartRateSectionStyles.categoryFont}>Maximum BPM</Text>
                </View>
                <View style={heartRateSectionStyles.categoryContainer}>
                  <Text style={heartRateSectionStyles.heartRateNumber}>
                    <AnimatorNumber value={70} countBy={2}/>
                    <Text style={heartRateSectionStyles.categoryFont}>BPM</Text>
                  </Text>
                  <Text style={heartRateSectionStyles.categoryFont}>Minimum BPM</Text>
                </View>
                <View style={heartRateSectionStyles.categoryContainer}>
                  <Text style={heartRateSectionStyles.heartRateNumber}>
                    <AnimatorNumber value={78} countBy={2}/>
                    <Text style={heartRateSectionStyles.categoryFont}>BPM</Text>
                  </Text>
                  <Text style={heartRateSectionStyles.categoryFont}>Average BPM</Text>
                </View>
              </View>
            </View>
            <View style={heartRateSectionStyles.measuringWrapper}>
              <View style={heartRateSectionStyles.measuringContainer}>
                <Text style={heartRateSectionStyles.heartRateNumberEstimation}>
                  <AnimatorNumber value={75} countBy={2}/>
                </Text>
                <Text style={heartRateSectionStyles.categoryFont}>BPM</Text>
              </View>
              <View style={heartRateSectionStyles.heartButtonContainer}>
                {buttonState}
              </View>
            </View>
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