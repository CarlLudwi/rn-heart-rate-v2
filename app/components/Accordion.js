import React, { Component, useEffect } from 'react'
import { Text, View } from 'react-native'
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
      try{
        const heartRateData = await API.graphql(graphqlOperation(customListHeartRateDates))
        console.log('asd')
        this.setState({
          heartRates: heartRateData.data.listHeartRateDates.items,
          isMounted: true
        })
      } catch (err) {
        console.log('Error fetching heart rates...', err)
      }
    }
    const subscriber = API.graphql(graphqlOperation(newOnHeartRatesPerDate)).subscribe({
      next: async() => {
        try{
          const heartRateData = await API.graphql(graphqlOperation(customListHeartRateDates))
          console.log('heartRates : ', heartRateData.data.listHeartRateDates.items)
          this.setState({
            heartRates: heartRateData.data.listHeartRateDates.items
          })
        } catch (err) {
          console.log('Error fetching heart rates...', err)
        }
      },
      error: error => console.error('Fail to get subscribe heart rate ', error),
      close: () => console.log("Done")
    })
    console.log('unsubscribe')
    subscriber.unsubscribe()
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
            heartRate.date.items.map((detail, index) => {
              return(
                <List.Item key={index}
                  left={
                    props => <List.Icon {...props} icon="cards-heart" color={colors.accent}/>
                  }
                  right={
                    props => <Text style={historyStyles.historyItemTime}>{detail.time}</Text>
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
              paddingBottom: 50
            }}>
              {renderData}
            </View>
          </List.Accordion>
        </List.AccordionGroup>
      )
  }
}

export default Accordion
