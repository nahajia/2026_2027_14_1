import { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator, FlatList, Image } from 'react-native';
import Cim from './Cim';

export default function App() {
  const [adatok,setAdatok]=useState([])
  const [tolt,setTolt]=useState(true)

  const szavazFelvisz=async (film_id)=>{
    alert(film_id)
    let bemenet={
      "szam":film_id
    }
    const response=await fetch(Cim+"/szavazatFelvitel")
    const data=await response.json()
    
  }

  const letoltes=async ()=>{
    const response=await fetch(Cim+"/film")
    const data=await response.json()
    //alert(JSON.stringify(data))
    setTolt(false)
    setAdatok(data)
  }

  useEffect(()=>{
    letoltes()
  },[])

  return (
    <View style={styles.container}>
      <Text style={{fontSize:25,fontStyle:"italic"}}>Marvel filmek</Text>
      

    { tolt  ?  
      <ActivityIndicator />
    :
      <View>
          <FlatList
            data={adatok}
            renderItem={({item})=>(
              <View>
                  <Text style={styles.cim}>{item.film_cim}</Text>
                  <Image 
                    source={{uri:Cim+"/kepek/"+item.film_kep}}
                    style={{width:250,height:250}}
                    />
                    <Button
                      title={"Szavazás ("+item.film_cim+")"}
                      onPress={() => szavazFelvisz(item.film_id)}
                    />
                   <View style={{
                        borderColor: "purple",
                        borderWidth: 2,
                        marginTop: 5,
                        alignSelf: "stretch",
                      }} />
              </View>
              )}
          />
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
    marginTop:80
  },
  cim:{
    fontSize:20,
    fontWeight:"bold",
    textAlign:"center",


  }
});