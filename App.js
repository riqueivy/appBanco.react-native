
import { Component } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Switch} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';

class App extends Component {
  constructor(props){
    super(props)
    this.state={
      input:'',
      idade:0,
      sexo:null,
      sexos:[
        {key: 1 , nome:'Nao quero declarar'},
        {key: 2 , nome:'Masculino'},
        {key: 3 , nome:'Feminino'},
        ],
      valor:200,
      botao:false, botao1:false,


    }
    this.clicar=this.clicar.bind(this)


  }
  clicar = () =>{
    if( this.state.idade === 0 || this.state.input === ''){
      alert('ERRO! "campos obrigatorios em branco!"')
    }else{
      alert('conta criada com sucesso')
    }
  }

  render(){
    let itensSexo = this.state.sexos.map((v) => {
      return <Picker.Item key={v.key} value={v.key} label={v.nome} />

    })
    return(
      <View style={Styles.container}>
        <Text style={Styles.titulo}>Criar conta</Text>
        <View>
          <Text style={Styles.texto}>*Nome completo:</Text>
          <TextInput placeholder='digite seu nome' style={Styles.textbox} onChangeText={(caixaTexto) => this.setState({input:(caixaTexto)})}/>

          <View style={{marginTop:30}}>
            <Text style={Styles.texto}>*Idade: </Text>
            <TextInput placeholder='digite sua idade' keyboardType='number-pad' style={Styles.textbox} onChangeText={(caixaNumero) => this.setState({idade:(caixaNumero)})}/>
          </View>
          

          <View style={{marginTop:30}}>
            <Text style={Styles.texto}>Sexo:</Text>
            <Picker 
            selectedValue={this.state.sexo} 
            onValueChange={(itemValue, itemIndex) => this.setState({sexo:itemValue})} 
            style={Styles.picker}>
              {itensSexo}
            </Picker>
          </View>

          <View style={{marginTop:30}}>
            <Text style={Styles.texto}>Selecione seu limite:</Text>
            <Slider 
            minimumValue={200}
            maximumValue={1000} 
            onValueChange={(valorSelecionado) => this.setState({valor:(valorSelecionado)})}
            value={this.state.valor}
            minimumTrackTintColor='blue'
            style={{width:350}}/>
            <Text>R${this.state.valor.toFixed(0)}</Text>
          </View>

          <View style={{marginTop:30, flexDirection:'row', justifyContent:'space-between', marginRight:20}}>
            <Text style={{marginTop:15}}>Estudante</Text>
            <Switch
            value={this.state.botao}
            onValueChange={(valorSelecionado) => this.setState({botao:(valorSelecionado)})}/>
            <Text style={{marginTop:15}}>Acesso especial</Text>
            <Switch
            value={this.state.botao1}
            onValueChange={(valorSelecionado) => this.setState({botao1:(valorSelecionado)})}/>
          </View>

          <View style={Styles.botao}>
            <Button title='Cadastrar-se' onPress={this.clicar}/>
          </View>

        </View>
      </View>
    )
  }
}

const Styles = StyleSheet.create({
  container:{
    flex:1,
    marginLeft:20


  },
  titulo:{
    margin:20,
    fontSize:20,
    fontWeight:'bold',
    marginTop:40,
  },

  textbox:{
    width:300,
    height:40,
    borderRadius:20,
    borderWidth: 2,
    borderColor:'lightgray',
    fontStyle:'italic',

  }, 

  view:{

  },

  texto:{
    marginLeft:10,
    margin:10
  },

  picker: {
  height: 50,
  width: 300,
  marginTop: -10,
  borderColor: 'gray',
  borderWidth: 1,
  borderRadius: 10,
  color: 'black',
},

botao:{
  marginRight:20,
  marginTop:40
}


})

export default App;

// && (AND) --> Ambas as condições precisam ser verdadeiras
// || (OU) --> Basta uma das condições ser verdadeira
// ! (NEGAÇAO) --> Inverte o valor booleano.