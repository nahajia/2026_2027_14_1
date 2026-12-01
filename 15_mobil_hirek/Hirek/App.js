import { useState,useEffect } from 'react';
import { View, Text, Button, StyleSheet,ActivityIndicator, FlatList } from 'react-native';

//https://newsapi.org/v2/top-headlines?country=us&apiKey=3896d67f06394c548239d21610ab6841

export default function App() {
  const [adatok,setAdatok]=useState([])
  const [tolt,setTolt]=useState(true)

  const letoltes=async ()=>{
      const response=await fetch("https://newsapi.org/v2/top-headlines?country=us&apiKey=3896d67f06394c548239d21610ab6841")
      const data=await response.json()
      //alert(JSON.stringify(data.articles))
      setTolt(false)
      setAdatok(data.articles)
  }

  useEffect(()=>{
      letoltes()
  },[])

  return (
    <View style={styles.container}>
      <Text style={styles.cim}>Hírek</Text>
      
      {tolt ? 
         <ActivityIndicator />
      : 
        <View>
          <FlatList 
              data={adatok}
              keyExtractor={(item,index)=>index.toString()}
              renderItem={({item,index})=> 
                <View>
                  <Text >{item.title}</Text>
                  
                </View>}
          
          />
          
        </View>  
      }

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    alignItems: 'center',
    marginTop:40,

  },
  cim:{
    color:"blue",
    fontSize:30,
    fontWeight:"bold"
  }
});