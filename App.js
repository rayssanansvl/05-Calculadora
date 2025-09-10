import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  // Tela onde guarda o que o usuário digitou
  const [tela, setTela] = useState("");

  // Função de chamada quando o usuário aperta algum número ou operação
  function apertar(valor) {
    setTela(tela + valor); //Mostra o resultado na tela
  }

  // Função para calcular o que está escrito na tela
  function calcular() {
    // Interpreta a string como conta matemática 
    try {
      setTela(eval(tela).toString()); //(pega um texto e executa como código)
      // Se der erro exibe esta mensagem
    } catch {
      setTela("Erro");
    }
  }
  // Função para limpar a tela 
  function limpar() {
    setTela("");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.display}>{tela || "0"}</Text>

      {/* Números da calculadora e as respectivas operações */}
      <View style={styles.linha}>
        <Botao valor="7" apertar={apertar} />
        <Botao valor="8" apertar={apertar} />
        <Botao valor="9" apertar={apertar} />
        <Botao valor="/" apertar={apertar} />
      </View>

      <View style={styles.linha}>
        <Botao valor="4" apertar={apertar} />
        <Botao valor="5" apertar={apertar} />
        <Botao valor="6" apertar={apertar} />
        <Botao valor="*" apertar={apertar} />
      </View>

      <View style={styles.linha}>
        <Botao valor="1" apertar={apertar} />
        <Botao valor="2" apertar={apertar} />
        <Botao valor="3" apertar={apertar} />
        <Botao valor="-" apertar={apertar} />
      </View>

      <View style={styles.linha}>
        <Botao valor="0" apertar={apertar} />
        <Botao valor="." apertar={apertar} />
        <Botao valor="=" apertar={calcular} />
        <Botao valor="+" apertar={apertar} />
      </View>

      {/* Linha com o botão de All Clear (limpar tudo) */}
      <View style={styles.linha}>
        <TouchableOpacity style={styles.botao} onPress={limpar}>
          <Text style={styles.texto}>AC</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Utilizando os props (valor e apertar), o "apertar" é a função chamada quando o botão é clicado
// O botão pressionado passa o "valor" como argumento
// A função na linha 10 pega o que já estava guardado na tela e acrescenta o valor que o usuário clicou
function Botao({ valor, apertar }) {
  return (
    <TouchableOpacity style={styles.botao} onPress={() => apertar(valor)}>
      <Text style={styles.texto}>{valor}</Text>
    </TouchableOpacity>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 10,
    backgroundColor: "#fff"
  },
  tela: {
    fontSize: 32,
    textAlign: "right",
    marginBottom: 20,
    padding: 20,
    backgroundColor: "#eee",
    
  },
  linha: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  display: {
    borderRadius: 8,
    backgroundColor: "#ddd",
    padding: 20,
    marginBottom: 20,
    minHeight: 80,
    justifyContent: "center",
  },
  botao: {
    flex: 1,
    margin: 5,
    backgroundColor: "#ddd",
    padding: 20,
    alignItems: "center",
    borderRadius: 5,
  },
  texto: {
    fontSize: 20,
  },
})
