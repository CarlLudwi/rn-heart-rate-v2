import React, { Component, useEffect } from 'react'
import { Text, View } from 'react-native'
import { DarkTheme, List } from 'react-native-paper'
import { historyStyles } from '../styles/history'
import { API, graphqlOperation } from 'aws-amplify';
import { customListHeartRateDates, customOnCreateHeartRateDate } from '../graphql/customQueries'
import { newOnHeartRatesPerDate } from '../graphql/com/amazonaws/amplify/generated/graphql/subscriptions'
import { colors } from '../styles/variables'

export class Accordion extends Component {

  state = {
    heartRates: []
  }

  async componentDidMount() {
    try{
      const subscriber = API.graphql(graphqlOperation(newOnHeartRatesPerDate)).subscribe({
        next: async() => {
          try{
            const heartRateData = await API.graphql(graphqlOperation(customListHeartRateDates))
            this.setState({
              heartRates: heartRateData.data.listHeartRateDates.items
            })
          } catch (err) {
            console.log('Error fetching heart rates...', err)
          }
        }
      })
    } catch(err) {
      console.log('Something went wrong with subscription ' + err)
    }
    return () => subscriber.unsubscribe()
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
    
    const renderData = this.state.heartRates.map((heartRate) => {
      return(
        <View style={historyStyles.historyItemContainer}>
          <Text style={historyStyles.historyItemTitle}>{this.checkDate(heartRate.id)}</Text>
          {
            heartRate.date.items.map((detail) => {
              return(
                <List.Item 
                  left={
                    props => <List.Icon {...props} icon="cards-heart" color={colors.primaryColor}/>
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
