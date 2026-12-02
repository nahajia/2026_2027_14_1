import { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator } from 'react-native';
import Cim from './Cim';

export default function App() {
  const [adatok,setAdatok]=useState([])
  const [tolt,setTolt]=useState(true)

  const letoltes=async ()=>{
    const response=await fetch(Cim+"/film")
    const data=await response.json()
    alert(JSON.stringify(data))
  }

  useEffect(()=>{
    letoltes()
  },[])

  return (
    <View style={styles.container}>
      <Text>Marvel filmek</Text>
      <Button
        title="Kattints ide"
        onPress={() => alert("Szia!")}
      />

    { tolt  ?  
      <ActivityIndicator />
    :
      <View>
      </View>  
    }


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});