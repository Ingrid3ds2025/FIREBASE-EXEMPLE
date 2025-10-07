import { useEffect, useState } from 'react';
import { StyleSheet, Text,  View, TouchableOpacity} from 'react-native';
import {db} from './src/firebaseConector';
import {doc, setDoc, getDoc, onSnapshot, collection, addDoc} from 'firebase/firestore';

export default function App() {

  const [nome, setNome] = useState("Carregando...");

  useEffect(()=>{
    async function getDados(){
    //   const docref = doc(db, "usuarios", "5TjmlqHXuQpfiP6aTLqm");

    //     getDados(docref)
    //     .then((snapshot) => {
    //       setNome(snapshot.data()?.nome)
    //     }).catch((err) => {
    //     console.log("erro:",);
    //     console.log(err)
    //   })
    // }
      onSnapshot(doc(db, "usuarios", "2"), (doc) => {
        setNome(doc.data()?.nome);
      })
    }
    getDados();
  }, []);

  async function cadastrarDados(){
    await addDoc(collection( db, "usuarios"),{
      nome: 'Ingrid',
      idade: 15,
      cargo: 'desempregada'
    })
  }

  async function cadastrarDados2(){
    await addDoc(collection( db, "usuarios"),{
      nome: 'Paloma',
      idade: 37,
      cargo: 'anjinha'
    })
  }



  return (
    <View style={styles.container}>
      <Text> Nome: {nome} </Text>
      
      <TouchableOpacity style={styles.button} onPress={cadastrarDados}>  
        <Text style={styles.textButton}>teste</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={cadastrarDados2}>  
        <Text style={styles.textButton}>cadastrar 2</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40
  },

  button: {
    backgroundColor: '#000000ff',
    alignSelf: 'flex-start',
  
  },
  textButton: {
  padding: 8,
  color: '#fff'
    
  }
});
