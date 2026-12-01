import { useState,useEffect } from 'react';
import { View, Text, Button, StyleSheet,ActivityIndicator, FlatList,Image, Linking, TouchableOpacity } from 'react-native';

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
                  <Text style={styles.foCim}>{item.title}</Text>
                  <Image source={{uri:item.urlToImage}} style={{width:200,height:200,margin:"auto",marginTop:5,marginBottom:5}}/>
                  <Text style={styles.rovid}>{item.description}</Text>
                  <Text style={styles.hosszabb}>{item.content}</Text>
                  <Text style={styles.datum}>{item.publishedAt.split("T")[0]} {item.publishedAt.split("T")[1].split("Z")[0]}</Text>
                  <Text style={styles.forras}>{item.source.name}</Text>
                  <TouchableOpacity 
                        style={styles.gomb} 
                        onPress={()=>Linking.openURL(item.url)}>

                      <Text style={{color:"white"}}>Olvass tovább...</Text>

                  </TouchableOpacity>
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
    backgroundColor:"#000066",
    

  },
  cim:{
    color:"blue",
    fontSize:30,
    fontWeight:"bold",
    color:"white"
  },
  foCim:{
    color:"white",
    textAlign:"center",
    fontSize:18
  },
  rovid:{
    color:"#8080ff",
    textAlign:"justify",
    margin:5,
    marginLeft:10,
    marginRight:10
  },
  hosszabb:{
    color:"#b3b3ff",
    textAlign:"justify",
    margin:5,
    marginLeft:10,
    marginRight:10
  },
  datum:{
    color:"#5ee155",
    textAlign:"justify",
    margin:5,
    marginLeft:10,
    marginRight:10
  },
  forras:{
    color:"#e9d224",
    textAlign:"justify",
    margin:5,
    marginLeft:10,
    marginRight:10,
    fontSize:20
  },
  gomb:{
    backgroundColor:"blue",
    alignItems:"center",
    padding:10,
    margin:10
  }
});