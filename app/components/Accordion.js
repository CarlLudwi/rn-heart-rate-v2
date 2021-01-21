import React, { Component } from 'react'
import { Text, View, ScrollView } from 'react-native'
import { DarkTheme, List } from 'react-native-paper'
import { historyStyles } from '../styles/history'
import { API, graphqlOperation } from 'aws-amplify';
import { customListHeartRateDates } from '../graphql/customQueries'
import { newOnHeartRatesPerDate } from '../graphql/com/amazonaws/amplify/generated/graphql/subscriptions'
import { colors } from '../styles/variables'

export class Accordion extends Component {

  state = {
    heartRate: [],
    heartRates: [],
    isMounted: false
  }

  async componentDidMount() {
    if(!this.state.isMounted){
      this.setState({
        isMounted: true
      })
      this.setHeartRates()
    } else {
      const subscriber = API.graphql(graphqlOperation(newOnHeartRatesPerDate)).subscribe({
        next: async() => {
          this.setHeartRates()
        },
        error: error => console.error('Fail to get subscribe heart rate ', error),
        close: () => console.log("Done")
      })
      return () => { subscriber.unsubscribe() }
    }
  }

  async setHeartRates(){
    try{
      const heartRateData = await API.graphql(graphqlOperation(customListHeartRateDates))
      this.setState({
        heartRates: heartRateData.data.listHeartRateDates.items
      })
    } catch (err) {
      console.log('Error fetching heart rates...', err)
    }
  }
  
  checkDate = (date) => {
    let currDate = new Date(date)
    let today = new Date()
    let diffInTime = today.getTime() - currDate.getTime()
    let diffInDays = diffInTime / (1000 * 3600 * 24)
    if(diffInDays < 1)
      return 'Today'
    else if (Math.floor(diffInDays) === 1) 
      return 'Yesterday'
    else
      return Math.floor(diffInDays) + ' days ago'
  }

  render() {
    
    const renderData = this.state.heartRates.map((heartRate, index) => {
      return(
        <View style={historyStyles.historyItemContainer} key={index}>
          <Text style={historyStyles.historyItemTitle}>{this.checkDate(heartRate.id)}</Text>
          {
            heartRate.date.items.sort((a, b) => (a.time < b.time) ? 1 : -1).map((detail, index) => {
              return(
                <List.Item key={index}
                  left={
                    props => <List.Icon {...props} icon="cards-heart" color={colors.accent}/>
                  }
                  right={
                    () => <Text style={historyStyles.historyItemTime}>{detail.time}</Text>
                  }
                  style={historyStyles.historyItem} 
                  titleStyle={historyStyles.historyItemBPM}
                  title={detail.bpm + " BPM"}
                  />
              )
            })
          }
        </View>
      )
    }) 
    
    return (
      <List.AccordionGroup>
        <List.Accordion theme={DarkTheme} style={historyStyles.history} titleStyle={historyStyles.historyTitle} title="HISTORY" id="1">
          <View style={{
            paddingBottom: 15
          }}>
            {renderData}
          </View>
        </List.Accordion>
      </List.AccordionGroup>
      )
  }
}

export default Accordion
