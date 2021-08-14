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
import { LineChart } from "react-native-chart-kit"
import { Dimensions } from "react-native"
import { Icon } from 'react-native-elements'
import { colors } from '../../styles/variables'

export default class HeartRate extends Component {

  state = {
    datas:[0],
    value: {
      state:{
        reported:{
          avg_bpm:0
        }
      }
    },
    clientID:'',
    isBeating:false,
    isDeviceReady:false,
    date:'',
    heartRates:[],
    heartRateDates:[],
    heartRatesPerDates:[],
    checkHeartRateDate:{},
    indicators:{
      max:0, min:0, avg:0
    }
  }

  pubSubSubscription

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
    this.pubSubSubscription = Amplify.PubSub.subscribe('$aws/things/ESP32-LilyGo/shadow/name/RawData/update').subscribe({
      next: msg => {
        let heartRatesJoined = this.state.heartRates.concat(msg.value.state.reported.avg_bpm)
        this.setState({
          heartRates: heartRatesJoined,
          value: msg.value,
          isBeating: true
        })
      },
      error: error => console.error('Fail to get heart rate ', error),
      close: () => console.log("Done")
    })
    // setTimeout(
    //   () => {
    //     this.setState({
    //       isBeating: false,
    //       datas: this.state.heartRates
    //     })
    //     console.log(this.state.heartRates)
    //     this.setIndicatorValues()
    //     subscribe.unsubscribe()      
    //     // this.createHeartRate(this.state.indicators.avg)
    //   }, 10000)
  }

  stopHeartRate() {
    if(this.pubSubSubscription){
      this.setState({
        isBeating: false,
        datas: this.state.heartRates
      })
      console.log(this.state.heartRates)
      this.setIndicatorValues()
      this.pubSubSubscription.unsubscribe()      
      this.pubSubSubscription = null
      // this.createHeartRate(this.state.indicators.avg)
    }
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
    let time = ((date.getUTCHours() < 10) ? '0' + date.getUTCHours() : date.getUTCHours()) 
                + ":" + 
               ((date.getUTCMinutes() < 10) ? '0' + date.getUTCMinutes() : date.getUTCMinutes()) 
    if(await this.checkDate(dateID)){
      const heartRatesPerDate = { bpm, time, heartRatesPerDatePerDateIdId:dateID }
      try{
        await API.graphql(graphqlOperation(createHeartRatesPerDate, { input: heartRatesPerDate }))
        console.log('Success to create heart rate per date ', dateID)
      } catch (err) {
        console.log('Error inserting heart rate at date ', dateID)
      }
      this.resetValues()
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

  setIndicatorValues(){
    let arr = this.state.heartRates
    let max = arr[0]
    let min = arr[0]
    let sum = 0
    arr.forEach(function(value){
      if(value > max)
        max = value
      if(value < min)
        min = value
      sum += value
    })
    let avg = (sum!==0) ? Math.floor(sum/arr.length) : 0
    this.setState({
      indicators: {
        max: max,
        min: min,
        avg: avg
      }
    })
  }

  resetValues(){
    let resetArr = []
    let resetDatas = [0]
    let resetVal = 0
    setTimeout(() => {
      this.setState({
        heartRates: resetArr,
        indicators:{
          max: resetVal, min: resetVal, avg: resetVal
        },
        value:{state:{reported:{
          avg_bpm: resetVal
        }}},
        datas: resetDatas
      })
    }, 5000)
  }

  render() {

    const avgBpm = this.state.value.state.reported.avg_bpm

    let buttonState = ''
    if(
      // this.state.isDeviceReady && 
      !this.state.isBeating)
      buttonState = <Icon raised size={70} name='heartbeat' type='font-awesome' color={colors.accent} onPress={async() => this.getHeartRate()} />
      else
      buttonState = <Icon raised size={70} name='remove' type='material-design' color={colors.accent} onPress={async() => this.stopHeartRate()}/>
    

    const chartConfig = {
      backgroundGradientFrom: "#FFFFFF",
      backgroundGradientFromOpacity: 0,
      backgroundGradientTo: "#FFFFFF",
      backgroundGradientToOpacity: 0,
      color: (opacity = 1) => `rgba(198, 40, 40, ${opacity})`,
      labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    }

    const screenWidth = Dimensions.get("window").width - 20
    const screenHeight = Dimensions.get("window").height - 100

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
                    <AnimatorNumber value={this.state.indicators.max} countBy={2}/>
                    <Text style={heartRateSectionStyles.categoryFont}>BPM</Text>
                  </Text>
                  <Text style={heartRateSectionStyles.categoryFont}>Maximum BPM</Text>
                </View>
                <View style={heartRateSectionStyles.categoryContainer}>
                  <Text style={heartRateSectionStyles.heartRateNumber}>
                    <AnimatorNumber value={this.state.indicators.min} countBy={2}/>
                    <Text style={heartRateSectionStyles.categoryFont}>BPM</Text>
                  </Text>
                  <Text style={heartRateSectionStyles.categoryFont}>Minimum BPM</Text>
                </View>
                <View style={heartRateSectionStyles.categoryContainer}>
                  <Text style={heartRateSectionStyles.heartRateNumber}>
                    <AnimatorNumber value={this.state.indicators.avg} countBy={2}/>
                    <Text style={heartRateSectionStyles.categoryFont}>BPM</Text>
                  </Text>
                  <Text style={heartRateSectionStyles.categoryFont}>Average BPM</Text>
                </View>
              </View>
            </View>
            <View style={heartRateSectionStyles.measuringWrapper}>
              <View style={heartRateSectionStyles.measuringContainer}>
                <Text style={heartRateSectionStyles.heartRateNumberEstimation}>
                  <AnimatorNumber value={avgBpm ? avgBpm : 0} countBy={2}/>
                </Text>
                <Text style={heartRateSectionStyles.categoryFont}>BPM</Text>
              </View>
              <View style={heartRateSectionStyles.heartButtonContainer}>
                {buttonState}
              </View>
            </View>
            <View style={historyStyles.historyWrapper}>
              <ScrollView style={[historyStyles.historyContainer, {maxHeight: screenHeight}]}>
                <Accordion/>
              </ScrollView>
            </View>
          </View>
        </View>
      </>
    )
  }
}